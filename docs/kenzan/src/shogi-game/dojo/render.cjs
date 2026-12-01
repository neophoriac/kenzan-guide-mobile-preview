const { ui } = require('./copy/index.mjs');
const { default: libraryUi, libraryAreaCopy, libraryLoadCopy } = require('./copy/library/ui.mjs');
const { dojoIconMarkup: icon } = require('./icons.mjs');
const { renderShogiMarkLegend } = require('../board-mark-legend.mjs');

const coordinates = (type, labels) => `<div class="shogi-coordinate-${type}" aria-hidden="true">${[...labels].map(label => `<span>${label}</span>`).join('')}</div>`;

function renderShogiTable({ prefix, cpuLabel, yourLabel, gridLabel, progressLabel, attributes = '', head = '', bezelContent = '' }) {
  const { phoneHand } = ui.board;
  const header = `<div class="shogi-hand"><span>${cpuLabel}</span><span class="shogi-phone-hand-label" aria-hidden="true">${phoneHand.opponent}</span><div data-${prefix}-cpu-hand data-phone-empty="${phoneHand.empty}"></div></div>
        ${progressLabel ? `<div class="shogi-think-slot">
          <div class="shogi-search-progress" data-${prefix}-search-progress hidden>
            <progress aria-label="${progressLabel}"></progress>
            <span data-${prefix}-search-detail></span>
          </div>
        </div>` : ''}
        ${coordinates('files', '987654321')}`;
  return `<div class="shogi-table"${attributes}>
        ${head ? `<div ${head}>${header}</div>` : header}
        <div class="shogi-board-frame">
          ${coordinates('ranks', 'abcdefghi')}
          <div class="shogi-board-bezel">
            <div class="shogi-board" role="grid" aria-label="${gridLabel}" data-${prefix}-grid></div>${bezelContent}
          </div>
        </div>
        <div class="shogi-hand"><span>${yourLabel}</span><div data-${prefix}-your-hand data-phone-empty="${phoneHand.empty}"></div><span class="shogi-phone-hand-label" aria-hidden="true">${phoneHand.player}</span></div>
      </div>`;
}

function renderDojo() {
  return `<div data-shogi-dojo hidden>
    <header data-dojo-header>
      <div role="group" aria-label="${libraryAreaCopy.areaSwitch}">
        <button type="button" data-dojo-action="area" data-dojo-area="course" aria-pressed="true">${libraryAreaCopy.course}</button>
        <button type="button" data-dojo-action="area" data-dojo-area="library" aria-pressed="false">${libraryAreaCopy.library}</button>
      </div>
    </header>
    <section data-dojo-path aria-labelledby="shogi-dojo-title" hidden>
      <header data-dojo-path-header>
        <h4 id="shogi-dojo-title" data-dojo-path-title>${ui.path.title}</h4>
        <div data-dojo-path-actions>
          <button type="button" data-dojo-action="continue" data-dojo-primary>${ui.path.start}</button>
          <button type="button" data-dojo-action="placement" aria-describedby="dojo-skip-ahead-note" title="${ui.path.skipAheadNote}" hidden>${ui.path.skipAhead}</button>
          <span id="dojo-skip-ahead-note" class="sr-only">${ui.path.skipAheadNote}</span>
          <div data-dojo-placement-actions hidden>
            <button type="button" data-dojo-action="placement-finish" hidden></button>
            <button type="button" data-dojo-action="placement-discard" hidden>${ui.path.discardSkipAhead}</button>
          </div>
          <button type="button" data-dojo-action="review" hidden></button>
        </div>
        <div data-dojo-path-note></div>
      </header>
      <p data-dojo-announcement aria-live="polite" aria-atomic="true"></p>
      <div data-dojo-path-panes>
        <div data-dojo-chapters role="group" aria-label="${ui.path.chaptersLabel}"></div>
        <div data-dojo-chapter-detail></div>
      </div>
    </section>
    <section data-dojo-lesson aria-label="${ui.lesson.regionLabel}" hidden>
      <header data-dojo-lesson-bar>
        <div data-dojo-lesson-identity>
          <button type="button" data-dojo-action="path" aria-label="${ui.lesson.backLabel}">${icon('back')}<span>${ui.lesson.back}</span></button>
          <div data-dojo-lesson-heading>
            <h4 data-dojo-title></h4>
            <span data-dojo-breadcrumb></span>
          </div>
        </div>
        <ol data-dojo-phases aria-label="${ui.lesson.stepsLabel}"></ol>
        <progress data-dojo-queue-progress aria-label="${ui.lesson.queueProgressLabel}" hidden></progress>
      </header>
      <div data-dojo-instruction-slot>
        <div data-dojo-instruction>
          <div data-dojo-instruction-copy>
            <span data-dojo-prompt></span>
            <div data-dojo-done-heading hidden>
              <span data-dojo-seal data-dojo-done-seal aria-hidden="true" lang="ja"></span>
              <h5 data-dojo-done-title></h5>
            </div>
            <p data-dojo-done-steps-left hidden></p>
            <p data-dojo-chapter-done hidden></p>
            <div data-dojo-tally-row hidden>
              <span data-dojo-done-pips data-dojo-mastery aria-hidden="true" hidden>
                <span data-dojo-mastery-dot></span><span data-dojo-mastery-dot></span><span data-dojo-mastery-dot></span>
              </span>
              <span data-dojo-tally hidden></span>
            </div>
            <p id="dojo-par-note" data-dojo-par-note class="sr-only" hidden>${ui.tally.parNote}</p>
            <p data-dojo-without-help hidden></p>
          </div>
          <p data-dojo-placement-intro hidden></p>
          <div data-dojo-frame-tools data-dojo-frame-actions hidden>
            <button type="button" data-dojo-frame-previous data-dojo-action="idea-prev" hidden>${icon('back')}<span>${ui.lesson.previousFrame}</span></button>
            <span data-dojo-frame-tally></span>
            <button type="button" data-dojo-frame-next data-dojo-action="idea-next" hidden>${icon('next')}<span>${ui.lesson.nextFrame}</span></button>
          </div>
          <p data-dojo-cpu-level hidden></p>
        </div>
      </div>
      ${renderShogiTable({ prefix: 'dojo', cpuLabel: ui.board.opponentHand, yourLabel: ui.board.yourHand,
        gridLabel: ui.board.gridLabel, attributes: ' data-dojo-table', head: 'data-dojo-table-head',
        bezelContent: `<span data-dojo-seal data-dojo-mastery-seal lang="ja" aria-hidden="true" hidden></span>` })}
      <div data-dojo-rail-slot>
        <div data-dojo-lesson-response data-dojo-rail>
          <div data-dojo-lesson-live class="sr-only" role="status" aria-live="polite" aria-atomic="true"></div>
          <div data-dojo-feedback-actions>
            <div data-dojo-feedback-panel hidden>
              <ul data-dojo-hint-history hidden></ul>
              <div data-dojo-feedback-line>
                <svg data-dojo-solved-icon viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false" hidden><path d="m3.5 8 3 3 6-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
                <span data-dojo-feedback></span>
              </div>
              <p data-dojo-mastery-line hidden></p>
              <span data-dojo-mastered-stamp hidden>${ui.lesson.doneStamp}</span>
            </div>
            <div data-dojo-actions hidden>
              <div data-dojo-leading-actions></div>
              <button type="button" data-dojo-action="hint" aria-keyshortcuts="H" title="${ui.lesson.shortcut({ key: 'H' })}" hidden></button>
              <div data-dojo-trailing-actions></div>
            </div>
            <p id="dojo-skip-puzzle-note" data-dojo-skip-puzzle-note hidden>${ui.lesson.skipPuzzleNote}</p>
          </div>
          <p data-dojo-done-note hidden></p>
          <div data-dojo-chapter-suggested-opponent hidden>
            <strong>${ui.path.opponentLabel}</strong>
            <div data-dojo-chapter-opponent-action></div>
            <p>${ui.path.opponentNote}</p>
          </div>
          <div data-dojo-choices role="group" aria-label="${ui.lesson.choicesLabel}" hidden></div>
          <div data-dojo-tools>
            <button type="button" data-dojo-glossary-open aria-haspopup="dialog" aria-controls="shogi-glossary">${icon('glossary')}${ui.path.glossary}</button>
            <button type="button" data-dojo-action="attacks" aria-pressed="false" aria-keyshortcuts="A" aria-describedby="dojo-attack-note" title="${ui.lesson.shortcut({ key: 'A' })}" hidden>${icon('attacks')}${ui.lesson.showAttacks}</button>
            <span id="dojo-attack-note" class="sr-only">${ui.lesson.showAttacksNote}</span>
            <details data-dojo-course-moves>
              <summary>${icon('moves')}${libraryUi.tools.moves}</summary>
              <ol start="0" aria-label="${libraryUi.tools.movesLabel}"></ol>
              <p>${libraryUi.lesson.watch.start}</p>
            </details>
            <details data-dojo-legend hidden>
              <summary>${ui.board.legendTitle}</summary>
              ${renderShogiMarkLegend()}
            </details>
            <details data-dojo-notes>
              <summary>${icon('words')}${ui.board.notesTitle}</summary>
              <p data-dojo-note hidden></p>
              <ul data-dojo-note-list hidden></ul>
              <p data-dojo-attack-summary hidden></p>
              <a data-dojo-source target="_blank" rel="noopener" hidden></a>
              <p data-dojo-keys>${ui.board.keys}</p>
            </details>
            <p data-dojo-side-note hidden></p>
          </div>
        </div>
      </div>
    </section>
    <section data-dojo-library aria-label="${libraryAreaCopy.library}" hidden>
      <div data-dojo-library-status hidden>
        <p role="status"></p>
        <button type="button" data-dojo-action="library-retry" hidden>${libraryLoadCopy.retry}</button>
      </div>
      <div data-dojo-library-view></div>
    </section>
    <template data-dojo-library-table>
      ${renderShogiTable({ prefix: 'dojo', cpuLabel: ui.board.opponentHand, yourLabel: ui.board.yourHand,
        gridLabel: ui.board.gridLabel, attributes: ' data-dojo-table', head: 'data-dojo-table-head' })}
    </template>
  </div>`;
}

function renderShogiGlossary() {
  return `<dialog id="shogi-glossary" data-dojo-glossary-dialog aria-labelledby="dojo-glossary-heading">
      <header data-dojo-glossary-header>
        <h4 id="dojo-glossary-heading">${ui.glossaryDialog.title}</h4>
        <button type="button" data-dojo-glossary-close autofocus>${icon('close')}${ui.glossaryDialog.close}</button>
      </header>
      <dl data-dojo-glossary-list tabindex="0">${ui.glossary.map(([term, meaning]) => `<dt>${term}</dt><dd>${meaning}</dd>`).join('')}</dl>
    </dialog>`;
}

module.exports = { renderDojo, renderShogiTable, renderShogiGlossary };
