import { measureInstructionCard } from './instruction-card.mjs';

const MIN_MOVE_RAIL_REM = 13.25;
const MAX_MOVE_RAIL_REM = 20;
const VIEWPORT_GUTTER_REM = 1.25;
const FRAME_PADDING = 16;
const FILES_HEIGHT = 18;
const BOARD_RATIO = 546 / 498;
const HAND_INLINE_PADDING = 12;
const HAND_BLOCK_PADDING = 6;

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
  let cardSeat;

  function positionCard() {
    const { workspace, instruction, response } = active;
    const beside = placement === 'beside';
    workspace.toggleAttribute('data-shogi-instructions-beside', beside);
    if (beside) response.prepend(instruction);
    else cardSeat.after(instruction);
    instruction.style.removeProperty('--shogi-task-height');
  }

  function measure() {
    frame = undefined;
    if (!active) return;
    const { workspace, table, grid, response, instruction, bar } = active;
    const narrow = phone.matches;
    const beside = placement === 'beside';
    const workspaceStyle = window.getComputedStyle(workspace);
    const tableStyle = window.getComputedStyle(table);
    const columnGap = Number.parseFloat(workspaceStyle.columnGap) || 0;
    const rowGap = Number.parseFloat(workspaceStyle.rowGap) || 0;
    const handGap = Number.parseFloat(tableStyle.rowGap) || 0;
    const insetX = Number.parseFloat(tableStyle.getPropertyValue('--shogi-bezel-inset-x')) / 100 || .01826;
    const insetY = Number.parseFloat(tableStyle.getPropertyValue('--shogi-bezel-inset-y')) / 100 || .01669;
    const cellWidth = (1 - 2 * insetX) / 9;
    const cellHeight = (1 - 2 * insetY) * BOARD_RATIO / 9;
    const width = workspace.clientWidth;
    const panelWidth = narrow ? 0 : response.offsetWidth;
    const dock = narrow ? workspace.querySelector('[data-shogi-phone-dock]') : null;
    const dockHeight = dock?.offsetHeight ?? 0;
    const gameBottom = game.getBoundingClientRect().bottom - (Number.parseFloat(window.getComputedStyle(game).paddingBottom) || 0);
    const stageTop = bar ? bar.getBoundingClientRect().bottom + rowGap : workspace.getBoundingClientRect().top;
    const height = gameBottom - stageTop;
    const key = [narrow, beside, width, panelWidth, height, dockHeight, columnGap, rowGap, handGap, insetX, insetY].join();
    if (signature === key || width <= 0 || height <= 0) return;
    signature = key;

    const handWidth = bezel => Math.floor(bezel * cellWidth) + HAND_INLINE_PADDING;
    const tableWidth = bezel => bezel + FRAME_PADDING + (narrow ? 0 : 2 * (handWidth(bezel) + columnGap));
    const maxWidth = narrow ? width - FRAME_PADDING
      : (width - panelWidth - 3 * columnGap - FRAME_PADDING - 2 * HAND_INLINE_PADDING) / (1 + 2 * cellWidth);
    const fixedHeight = FILES_HEIGHT + FRAME_PADDING + (narrow ? dockHeight + rowGap + 2 * HAND_BLOCK_PADDING + 3 * handGap : 0);
    const heightRatio = BOARD_RATIO + (narrow ? 2 * cellHeight : 0);
    const usable = height - fixedHeight - (beside ? 0 : rowGap);
    let bezel = Math.max(1, Math.floor(Math.min(maxWidth, usable / heightRatio)));
    if (!beside) {
      // The card spans the table. A narrower board can wrap the longest task
      // again, so resolve both dimensions together before publishing either.
      let cardHeight;
      while (true) {
        cardHeight = measureInstructionCard(instruction, tasks, narrow ? width : tableWidth(bezel));
        const fits = Math.max(1, Math.floor((usable - cardHeight) / heightRatio));
        if (fits >= bezel) break;
        bezel = fits;
      }
      instruction.style.setProperty('--shogi-task-height', cardHeight + 'px');
    }
    const handHeight = Math.max(1, Math.floor(bezel * cellHeight) - 1);
    workspace.style.setProperty('--shogi-fit-width', bezel + FRAME_PADDING + 'px');
    workspace.style.setProperty('--shogi-fit-height', bezel * BOARD_RATIO + FRAME_PADDING + 'px');
    workspace.style.setProperty('--shogi-fit-hand', handWidth(bezel) + 'px');
    workspace.style.setProperty('--shogi-fit-cell-width', Math.max(1, Math.floor(bezel * cellWidth) - 1) + 'px');
    workspace.style.setProperty('--shogi-fit-cell-height', handHeight + 'px');
    workspace.style.setProperty('--shogi-phone-hand-height', handHeight + HAND_BLOCK_PADDING + 'px');
    workspace.style.setProperty('--shogi-table-fit', tableWidth(bezel) + 'px');
    active.onLayout?.({ narrow });

    const bounds = grid.getBoundingClientRect();
    if (measurement?.width === bounds.width && measurement?.height === bounds.height) return;
    measurement = { grid, width: bounds.width, height: bounds.height };
    for (const listener of listeners) listener(measurement);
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
    if (cardSeat) {
      cardSeat.replaceWith(active.instruction);
      cardSeat = undefined;
    }
    active = next;
    tasks = nextTasks;
    signature = undefined;
    measurement = undefined;
    if (!active) return;

    cardSeat = document.createComment('shogi-task');
    active.instruction.before(cardSeat);
    positionCard();
    // The response and the board contents are deliberately outside this set.
    for (const target of new Set([game, active.workspace, active.bar])) if (target) sizes.observe(target);
    schedule();
  }

  function setInstructionPlacement(value) {
    if (placement === value) return;
    placement = value;
    if (!active) return;
    positionCard();
    signature = undefined;
    schedule();
  }

  window.addEventListener('resize', schedule, { signal });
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

