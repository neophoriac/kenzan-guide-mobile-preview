import { measureInstructionCard } from './instruction-card.mjs';

const MIN_MOVE_RAIL_REM = 13.25;
const MAX_MOVE_RAIL_REM = 20;
const VIEWPORT_GUTTER_REM = 1.25;
const FRAME_PADDING = 16;
const FILES_HEIGHT = 18;
const BOARD_RATIO = 546 / 498;
const HAND_INLINE_PADDING = 12;
// The board never shrinks below this (about 31px cells). In a short window the stage scrolls instead.
const MIN_BOARD_PX = 288;

function mountViewportBoardLayout(game, signal) {
  const { ownerDocument: document } = game;
  const { defaultView: window } = document;
  const phone = window.matchMedia('(max-width: 700px)');
  const listeners = new Set();
  let active;
  let tasks;
  let frame;
  let measurement;
  let signature;
  let placement = 'top';
  const instructionSeats = new WeakMap();

  function positionDesktopCard({ workspace, instruction, response }, beside) {
    let seat = instructionSeats.get(instruction);
    if (!seat) {
      seat = document.createComment('shogi-task');
      instruction.before(seat);
      instructionSeats.set(instruction, seat);
    }
    workspace.toggleAttribute('data-shogi-instructions-beside', beside);
    if (beside) {
      if (response.firstElementChild !== instruction) response.prepend(instruction);
      instruction.style.removeProperty('--shogi-task-height');
    } else if (seat.nextSibling !== instruction) seat.after(instruction);
  }

  function publishGridSize(grid) {
    const { width, height } = grid.getBoundingClientRect();
    if (measurement?.width === width && measurement?.height === height) return;
    measurement = { grid, width, height };
    for (const listener of listeners) listener(measurement);
  }

  function measure() {
    frame = undefined;
    if (!active) return;
    const { workspace, table, grid, response, instruction, bar } = active;
    if (phone.matches) {
      // The board uses its full-width art ratio. The phone card owns the task.
      signature = undefined;
      workspace.removeAttribute('data-shogi-instructions-beside');
      game.removeAttribute('data-shogi-board-floor');
      active.onLayout?.({ narrow: true });
      publishGridSize(grid);
      return;
    }
    const beside = placement === 'beside';
    const workspaceStyle = window.getComputedStyle(workspace);
    const tableStyle = window.getComputedStyle(table);
    const columnGap = Number.parseFloat(workspaceStyle.columnGap) || 0;
    const rowGap = Number.parseFloat(workspaceStyle.rowGap) || 0;
    const insetX = Number.parseFloat(tableStyle.getPropertyValue('--shogi-bezel-inset-x')) / 100 || .01826;
    const insetY = Number.parseFloat(tableStyle.getPropertyValue('--shogi-bezel-inset-y')) / 100 || .01669;
    const cellWidth = (1 - 2 * insetX) / 9;
    const cellHeight = (1 - 2 * insetY) * BOARD_RATIO / 9;
    const width = workspace.clientWidth;
    const panelWidth = response.offsetWidth;
    const gameBottom = game.getBoundingClientRect().bottom - (Number.parseFloat(window.getComputedStyle(game).paddingBottom) || 0);
    // When the stage scrolls (a floored board), its contents move up by scrollTop. Add it back so the
    // measurement is the same at any scroll position and the floor cannot switch itself off.
    const scroller = stageScroller(bar ?? workspace);
    const stageTop = (bar ? bar.getBoundingClientRect().bottom + rowGap : workspace.getBoundingClientRect().top)
      + (scroller?.scrollTop ?? 0);
    const height = gameBottom - stageTop;
    const key = [beside, width, panelWidth, height, columnGap, rowGap, insetX, insetY].join();
    if (signature === key || width <= 0 || height <= 0) return;
    signature = key;
    // The phone card restores its nodes before this desktop animation frame.
    positionDesktopCard(active, beside);

    const handWidth = bezel => Math.floor(bezel * cellWidth) + HAND_INLINE_PADDING;
    const tableWidth = bezel => bezel + FRAME_PADDING + 2 * (handWidth(bezel) + columnGap);
    const maxWidth = (width - panelWidth - 3 * columnGap - FRAME_PADDING - 2 * HAND_INLINE_PADDING) / (1 + 2 * cellWidth);
    const fixedHeight = FILES_HEIGHT + FRAME_PADDING;
    const usable = height - fixedHeight - (beside ? 0 : rowGap);
    // Width always wins over the floor; height never pushes the board below it.
    const floor = Math.max(1, Math.min(Math.floor(maxWidth), MIN_BOARD_PX));
    let bezel = Math.max(floor, Math.floor(Math.min(maxWidth, usable / BOARD_RATIO)));
    let cardHeight = 0;
    if (!beside) {
      // The card spans the table. A narrower board can wrap the longest task
      // again, so resolve both dimensions together before publishing either.
      // Without the floor, a short window shrinks the board, which narrows and
      // lengthens the card, which shrinks the board again until both collapse.
      while (true) {
        cardHeight = measureInstructionCard(instruction, tasks, tableWidth(bezel));
        const fits = Math.floor((usable - cardHeight) / BOARD_RATIO);
        if (fits >= bezel) break;
        if (fits <= floor) {
          if (bezel !== floor) {
            bezel = floor;
            cardHeight = measureInstructionCard(instruction, tasks, tableWidth(bezel));
          }
          break;
        }
        bezel = fits;
      }
      instruction.style.setProperty('--shogi-task-height', cardHeight + 'px');
    }
    // Flag the stage as scrolling only when the content really overflows. The measurement above
    // ignores scrolling, so the flag cannot feed back into it.
    game.toggleAttribute('data-shogi-board-floor', bezel * BOARD_RATIO + cardHeight > usable + 1);
    const handHeight = Math.max(1, Math.floor(bezel * cellHeight) - 1);
    workspace.style.setProperty('--shogi-fit-width', bezel + FRAME_PADDING + 'px');
    workspace.style.setProperty('--shogi-fit-height', bezel * BOARD_RATIO + FRAME_PADDING + 'px');
    workspace.style.setProperty('--shogi-fit-hand', handWidth(bezel) + 'px');
    workspace.style.setProperty('--shogi-fit-cell-width', Math.max(1, Math.floor(bezel * cellWidth) - 1) + 'px');
    workspace.style.setProperty('--shogi-fit-cell-height', handHeight + 'px');
    workspace.style.setProperty('--shogi-table-fit', tableWidth(bezel) + 'px');
    active.onLayout?.({ narrow: false });
    publishGridSize(grid);
  }

  function schedule() {
    if (active && frame === undefined && !signal.aborted) frame = window.requestAnimationFrame(measure);
  }

  const sizes = new window.ResizeObserver(schedule);
  function setActiveWorkspace(next) {
    if (next && signal.aborted) return;
    const nextTasks = next?.instructionTasks ?? [];
    if (active?.grid === next?.grid) {
      if (!next || nextTasks === tasks) return;
      tasks = nextTasks;
      signature = undefined;
      schedule();
      return;
    }
    if (frame !== undefined) window.cancelAnimationFrame(frame);
    frame = undefined;
    sizes.disconnect();
    active = next;
    tasks = nextTasks;
    signature = undefined;
    measurement = undefined;
    if (!active) {
      // No board on screen (for example the Dojo Path): nothing needs the scrolling stage.
      game.removeAttribute('data-shogi-board-floor');
      return;
    }

    // The response and the board contents are deliberately outside this set.
    for (const target of new Set([game, active.workspace, active.bar])) if (target) sizes.observe(target);
    schedule();
  }

  function setInstructionPlacement(value) {
    if (placement === value) return;
    placement = value;
    if (!active) return;
    signature = undefined;
    schedule();
  }

  // The page row that holds the stage, which scrolls when the board sits at its minimum size.
  function stageScroller(node) {
    let row = node;
    while (row && row.parentElement && row.parentElement !== game) row = row.parentElement;
    return row?.parentElement === game ? row : undefined;
  }
  // Keyboard focus moves squares with preventScroll, so keep the focused control visible
  // whenever the stage is scrolling.
  game.addEventListener('focusin', event => {
    if (game.hasAttribute?.('data-shogi-board-floor') && stageScroller(event.target)) {
      event.target.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
    }
  }, { signal });
  window.addEventListener('resize', schedule, { signal });
  phone.addEventListener('change', schedule, { signal });
  document.fonts?.ready.then(() => {
    signature = undefined;
    schedule();
  });
  signal.addEventListener('abort', () => {
    setActiveWorkspace(null);
    listeners.clear();
  }, { once: true });
  return {
    setActiveWorkspace, setInstructionPlacement,
    onGridResize(callback) {
      listeners.add(callback);
      if (measurement) callback(measurement);
      return () => listeners.delete(callback);
    },
  };
}
export function mountShogiBoardLayout(game, signal) {
  const button = game.querySelector('[data-shogi-expand]');
  if (!button) return mountViewportBoardLayout(game, signal);
  const guideIndex = game.closest('[data-sidebar-layout]')?.querySelector('.sidebar-dock');
  const { ownerDocument: document } = game;
  const window = document.defaultView;
  const page = document.documentElement;
  const gridListeners = new Set();
  let active;
  let revision = 0;
  let frame;
  let gridSize;
  let railWidth;
  let railOffset;

  function clearRail() {
    game.removeAttribute('data-shogi-side-rail');
    game.style.removeProperty('--shogi-wide-rail-width');
    game.style.removeProperty('--shogi-wide-rail-offset');
    railWidth = undefined;
    railOffset = undefined;
  }

  function measureRail(workspace) {
    // The workspace spans the panel in either width mode. Its tracks can extend beyond this box.
    const bounds = workspace.getBoundingClientRect();
    const rem = Number.parseFloat(window.getComputedStyle(page).fontSize);
    const gap = Number.parseFloat(window.getComputedStyle(workspace).columnGap) || 0;
    const available = page.clientWidth - bounds.right - gap - VIEWPORT_GUTTER_REM * rem;
    const width = Math.min(available, MAX_MOVE_RAIL_REM * rem);
    if (bounds.width > 0 && width >= MIN_MOVE_RAIL_REM * rem) return width;
  }

  function arrangeRail({ table, bezel }, width) {
    if (width === undefined) {
      if (railWidth !== undefined) clearRail();
      return;
    }
    const offset = bezel.getBoundingClientRect().top - table.getBoundingClientRect().top;
    if (railWidth !== width) {
      railWidth = width;
      game.style.setProperty('--shogi-wide-rail-width', `${width}px`);
    }
    if (railOffset !== offset) {
      railOffset = offset;
      game.style.setProperty('--shogi-wide-rail-offset', `${offset}px`);
    }
    if (!game.hasAttribute('data-shogi-side-rail')) game.setAttribute('data-shogi-side-rail', '');
  }

  function scheduleLayout() {
    if (!active || frame !== undefined) return;
    const scheduled = revision;
    frame = window.requestAnimationFrame(() => {
      if (scheduled !== revision) return;
      frame = undefined;
      const expanded = sharedFullWidth();
      const availableRailWidth = expanded || active.onLayout ? measureRail(active.workspace) : undefined;
      const sideRailFits = availableRailWidth !== undefined;
      arrangeRail(active, expanded ? availableRailWidth : undefined);
      active.onLayout?.({ expanded, sideRail: expanded && sideRailFits, sideRailFits });
      if (scheduled !== revision) return;
      const { grid } = active;
      const { width, height } = grid.getBoundingClientRect();
      if (gridSize?.width === width && gridSize?.height === height) return;
      const measurement = { grid, width, height };
      gridSize = measurement;
      for (const listener of gridListeners) {
        if (scheduled !== revision) break;
        listener(measurement);
      }
    });
  }

  const sizes = new window.ResizeObserver(scheduleLayout);
  function setActiveWorkspace(workspace) {
    if (workspace && signal.aborted) return;
    if (active?.workspace === workspace?.workspace && active?.grid === workspace?.grid &&
        active?.table === workspace?.table && active?.bezel === workspace?.bezel &&
        active?.cpuHand === workspace?.cpuHand) return;
    revision++;
    if (frame !== undefined) window.cancelAnimationFrame(frame);
    frame = undefined;
    sizes.disconnect();
    gridSize = undefined;
    active?.onLayout?.(null);
    active = workspace;
    clearRail();
    if (!active) return;
    const targets = new Set([active.workspace, active.table, active.grid, active.cpuHand, guideIndex,
      ...(active.layoutTargets ?? [])]);
    for (const target of targets) if (target) sizes.observe(target);
    scheduleLayout();
  }

  const sharedFullWidth = () => game.hasAttribute('data-shogi-expanded');

  function updateWidthButton() {
    const fullWidth = sharedFullWidth();
    button.setAttribute('aria-pressed', String(fullWidth));
    button.title = fullWidth ? 'Restore board width' : 'Use full-width board';
    if (!fullWidth && railWidth !== undefined) clearRail();
  }

  window.addEventListener('resize', scheduleLayout, { signal });
  button.addEventListener('click', () => {
    if (button.hidden) return;
    game.toggleAttribute('data-shogi-expanded', !sharedFullWidth());
    updateWidthButton();
    scheduleLayout();
  }, { signal });
  signal.addEventListener('abort', () => {
    setActiveWorkspace(null);
    gridListeners.clear();
  }, { once: true });
  game.toggleAttribute('data-shogi-expanded', true);
  updateWidthButton();
  return {
    setActiveWorkspace,
    onGridResize(callback) {
      gridListeners.add(callback);
      if (gridSize) callback(gridSize);
      return () => gridListeners.delete(callback);
    },
  };
}

