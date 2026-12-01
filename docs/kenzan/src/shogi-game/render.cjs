const { renderShogiAbout } = require('./render-about.cjs');
const { renderDojo, renderShogiTable, renderShogiGlossary } = require('./dojo/render.cjs');
const { ui: dojoCopy } = require('./dojo/copy/index.mjs');
const { attackVariants } = require('./kenzan-tuning-copy.cjs');
const { renderShogiMarkLegend } = require('./board-mark-legend.mjs');
const { renderGuideAppearance } = require('../guide/render-appearance.cjs');

const shogiBoardAsset = 'assets/shogi-board.js';
const icon = path => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${path}"/></svg>`;
const reviewIcon = (name, label, path) => `<button type="button" class="shogi-review-action" aria-label="${label}" data-shogi-review-${name} hidden>${icon(path)}</button>`;
const moveIcons = {
  play: 'm8 5 12 7-12 7z',
  different: 'M4 7h15m-4-4 4 4-4 4M20 17H5m4-4-4 4 4 4',
  back: 'M3 9h12a5 5 0 0 1 0 10h-2M7 5 3 9l4 4',
  restart: 'M4 11a8 8 0 1 1 2 6M4 5v6h6',
};

const tuningFields = [
  {
    preference: 'kenzanDepth', label: 'Search depth',
    description: 'How far ahead the CPU looks.',
    values: ['At 1, it scores its next move.', 'At 6, it can look up to three moves per side. Expect a longer wait.']
  },
  {
    preference: 'kenzanProfile', label: 'Playing profile',
    description: 'Changes which openings and formations the CPU favors.',
    values: ['Profile 1 sometimes favors shifting its rook across the board early.',
      'Profile 11 favors moving its king toward a back corner for shelter.']
  },
  {
    preference: 'kenzanVariant', label: 'Attack variant',
    description: 'Changes how the CPU scores an exchange of pieces, from the first capture through possible recaptures.',
    values: attackVariants.map((effect, value) => `<strong>${value}</strong> · ${effect}`)
  },
  {
    preference: 'kenzanVariety', label: 'Variety',
    description: 'Changes the order in which the CPU considers moves.',
    values: ['At 0, it always looks for attacks that could open up behind another piece.',
      'At 15, it skips those extra checks on 15 of the 16 possible rolls.']
  }
];

function renderTuningField({ preference, label, description, values }) {
  const id = `shogi-${preference}`;
  return `<div class="shogi-tuning-option">
    <div class="shogi-tuning-heading" data-shogi-tuning-help>
      <label for="${id}">${label}</label>
      <button type="button" class="shogi-tuning-info" aria-label="About ${label.toLowerCase()}" aria-describedby="${id}-help" aria-controls="${id}-help" aria-expanded="false">
        ${icon('M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 11v5m0-8h.01')}
      </button>
      <div class="shogi-tuning-tooltip" id="${id}-help" role="tooltip" hidden>
        <p>${description}</p>
        ${values.map(value => `<p>${value}</p>`).join('')}
      </div>
    </div>
    <select id="${id}" data-shogi-preference="${preference}"></select>
  </div>`;
}

function renderShogiSaves() {
  return `<details data-shogi-saves hidden>
      <summary>${icon('M3 7a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z')}Saved games</summary>
      <div class="shogi-tool-panel">
        <button type="button" class="shogi-save-current" data-shogi-save>Save current game</button>
        <div class="shogi-saved-games">
          <select aria-label="Saved game" disabled><option>No saved games</option></select>
          <div class="shogi-actions">
            <button type="button" data-shogi-load-save disabled>Load game</button>
            <button type="button" data-shogi-remove-save disabled>Delete</button>
          </div>
        </div>
        <p data-shogi-save-status role="status"></p>
      </div>
    </details>`;
}

function renderShogiTools() {
  return `<div class="shogi-tools">
    <button type="button" class="shogi-tool shogi-about-link" data-shogi-about-open aria-haspopup="dialog" aria-controls="shogi-about" aria-label="About" title="About">${icon('M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 11v5m0-8h.01')}</button>
    <button type="button" class="shogi-tool shogi-about-link" data-shogi-glossary-open aria-haspopup="dialog" aria-controls="shogi-glossary" aria-label="${dojoCopy.path.glossary}" title="${dojoCopy.path.glossary}">${icon('M4 19V5a2 2 0 0 1 2-2h14v18H6a2 2 0 1 1 0-4h14M8 7h8m-8 4h6')}</button>
    <details data-shogi-preferences>
      <summary class="shogi-tool" aria-label="Shogi settings" title="Shogi settings">${icon('M10 3h4l.4 2.7 1.4.8 2.6-1 2 3.5-2.1 1.8v1.6l2.1 1.8-2 3.5-2.6-1-1.4.8L14 21h-4l-.4-2.7-1.4-.8-2.6 1-2-3.5 2.1-1.8v-1.6L3.6 9l2-3.5 2.6 1 1.4-.8L10 3ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z')}</summary>
      <div class="shogi-tool-panel shogi-preference-panel">
        <fieldset>
          <legend>Board</legend>
          <label>Instructions<select data-shogi-preference="instructions">
            <option value="top">On top</option>
            <option value="beside">Beside the board</option>
          </select></label>
          <label><span>Color-code pieces</span><input type="checkbox" data-shogi-preference="colorPieces"></label>
          <label><span>English names on hover</span><input type="checkbox" data-shogi-preference="pieceNames"></label>
          <label><span>Show last-move arrow</span><input type="checkbox" data-shogi-preference="showLastMove"></label>
          <label><span>Animate moves</span><input type="checkbox" data-shogi-preference="animateMoves"></label>
          <label><span>Allow Undo in Free Play</span><input type="checkbox" data-shogi-preference="allowUndo"></label>
          <label><span>Hints in ranked Free Play</span><input type="checkbox" data-shogi-preference="rankedHints"></label>
          <label><span>Show engine search details</span><input type="checkbox" data-shogi-preference="showSearchDetails"></label>
        </fieldset>
        <fieldset class="shogi-engine-preferences">
          <legend>Engines</legend>
          <label>General CPU<select data-shogi-preference="freeEngine"></select></label>
          <label>Move suggestions<select data-shogi-preference="suggestionEngine"></select></label>
        </fieldset>
      </div>
    </details>
    <button type="button" class="shogi-tool" data-shogi-guide-search aria-label="Search the guide" title="Search the guide">${icon('M21 21l-4.3-4.3m2.3-5.7a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z')}</button>
    ${renderGuideAppearance('guide-appearance shogi-tool')}
  </div>`;
}

function renderBoardLegend() {
  return `<details data-shogi-board-legend><summary>${icon('M4 5h16M4 12h16M4 19h16M8 3v4m4 3v4m4 3v4')}${dojoCopy.board.legendTitle}</summary>
    ${renderShogiMarkLegend()}
  </details>`;
}

function renderBoardTools() {
  return `<div class="shogi-page-board-tools" role="group" aria-label="Board tools">
    <button type="button" data-shogi-attacks aria-pressed="false">${icon('M2 12s3.7-6 10-6 10 6 10 6-3.7 6-10 6S2 12 2 12Zm7 0a3 3 0 1 0 6 0 3 3 0 0 0-6 0Z')}${dojoCopy.lesson.showAttacks}</button>
    <details data-shogi-board-moves><summary>${icon('M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01')}Moves</summary><ol></ol><p hidden>No moves yet.</p></details>
    <details data-shogi-board-words><summary>${icon('M4 5h16v12H9l-5 4zm4 4h8m-8 4h5')}${dojoCopy.board.notesTitle}</summary><div></div></details>
    ${renderBoardLegend()}
  </div>`;
}

function renderShogiBoard() {
  return `<details id="shogi-board" class="shogi-panel" data-shogi-board="${shogiBoardAsset}" open>
  <summary>Play Shogi</summary>
  <div class="shogi-load" data-shogi-load>
    <p role="status">Loading the Shogi board…</p>
    <button type="button" data-shogi-retry hidden>Retry loading</button>
  </div>
  <div class="shogi-game shogi-page-game" data-shogi-game hidden>
    <div class="shogi-page-top">
      <div class="shogi-modes" role="group" aria-label="Shogi mode">
        <button type="button" data-shogi-mode="challenge">Challenge routes</button>
        <button type="button" data-shogi-mode="ranked">Ranked routes</button>
        <button type="button" data-shogi-mode="practice">Free play</button>
        <button type="button" data-shogi-mode="learn">Learn</button>
        <button type="button" data-shogi-mode="dojo">${dojoCopy.about.title}</button>
      </div>
      <div class="shogi-phone-mode">
        <select data-shogi-mode-select aria-label="Shogi mode"></select>
        ${icon('m6 9 6 6 6-6')}
      </div>
      ${renderShogiTools()}
    </div>
    <div class="shogi-workspace" data-shogi-workspace>
      <div class="shogi-page-instruction" data-shogi-instruction data-shogi-task-card role="status" aria-live="polite" aria-atomic="true">
        <div data-shogi-task-text></div>
      </div>
      ${renderShogiTable({ prefix: 'shogi', cpuLabel: 'CPU’s hand', yourLabel: 'Your hand',
        gridLabel: 'Shogi board, your pieces at the bottom' })}
      <aside class="shogi-move-panel" aria-label="Controls">
        <div data-shogi-responses aria-live="polite" aria-atomic="true">
          <div class="shogi-page-instruction-meta">
            <span class="shogi-status" data-shogi-status></span>
            <p class="shogi-engine" data-shogi-engine></p>
          </div>
          <strong class="shogi-move-title" data-shogi-message></strong>
          <p data-shogi-help></p>
          <p data-shogi-follow-up hidden></p>
          <p class="shogi-last" data-shogi-last hidden></p>
          <div class="shogi-search-progress" data-shogi-search-progress hidden>
            <progress aria-label="Shogi search progress"></progress>
            <span data-shogi-search-detail></span>
          </div>
          <div class="shogi-search-report" role="group" aria-label="Engine search details" data-shogi-search-report hidden>
            <p data-shogi-search-candidate hidden></p>
            <p data-shogi-search-line hidden></p>
          </div>
        </div>
      <div class="shogi-setup" data-shogi-setup>
        <label data-shogi-match-row><span data-shogi-match-label>Challenge</span><select data-shogi-match></select></label>
        <div class="shogi-learn-setup" data-shogi-learn-setup hidden>
          <label>Lesson category<select data-shogi-learn-category></select></label>
          <label>Lesson<select data-shogi-learn-lesson></select></label>
          <label data-shogi-learn-variation-row hidden>Practice example<select data-shogi-learn-variation></select></label>
          <label data-shogi-learn-opponent-reply-row hidden>Opponent reply<select data-shogi-learn-opponent-reply></select></label>
          <div class="shogi-learn-overview">
            <p class="shogi-disposition" data-shogi-learn-goal></p>
            <button type="button" class="shogi-intro-link" data-shogi-learn-intro-open aria-haspopup="dialog" hidden>Lesson intro</button>
          </div>
          <div class="shogi-disposition" data-shogi-learn-source hidden>
            <span data-shogi-learn-event></span>
            <details><summary>Game sources</summary><ul data-shogi-learn-links></ul></details>
          </div>
        </div>
        <label data-shogi-start-label>First move<select data-shogi-start></select></label>
        <label class="shogi-difficulty" data-shogi-level-label hidden>Difficulty <output data-shogi-level-value>5 / 10</output>
          <input type="range" min="1" max="10" step="1" value="5" data-shogi-level></label>
        <div class="shogi-kenzan-setup" data-shogi-kenzan-tuning hidden>
          <label class="shogi-kenzan-mode">Kenzan CPU<select data-shogi-preference="kenzanMode">
            <option value="difficulty">Difficulty level</option>
            <option value="fine">Fine tune</option>
          </select></label>
          <label class="shogi-difficulty shogi-kenzan-level" data-shogi-kenzan-level-row>Difficulty
            <output data-shogi-kenzan-level-value></output>
            <input type="range" step="1" data-shogi-preference="kenzanLevel">
          </label>
          <div class="shogi-kenzan-settings" data-shogi-kenzan-fine hidden>
            ${tuningFields.map(renderTuningField).join('')}
          </div>
        </div>
        <p class="shogi-disposition" data-shogi-disposition hidden><strong>Opponent disposition</strong> <span data-shogi-disposition-text></span></p>
      </div>
        <div class="shogi-choices" data-shogi-choices hidden></div>
        <div class="shogi-actions">
          <button type="button" class="shogi-primary" data-shogi-advance hidden>${icon(moveIcons.play)}<span data-shogi-advance-label>Play move</span></button>
          <button type="button" data-shogi-alternate hidden>${icon(moveIcons.different)}Different CPU reply</button>
          <button type="button" data-shogi-back>${icon(moveIcons.back)}<span data-shogi-back-label>Back</span></button>
          <button type="button" data-shogi-restart>${icon(moveIcons.restart)}Restart</button>
          ${reviewIcon('previous', 'Previous position', 'm14 6-6 6 6 6')}
          ${reviewIcon('next', 'Next position', 'm10 6 6 6-6 6')}
          ${reviewIcon('fork', 'Try from here', 'M6 20V4m0 12 11-11m-6 0h6v6')}
          ${reviewIcon('return', 'Return to latest', 'm5 6 6 6-6 6m6-12 6 6-6 6m8-12v12')}
          ${reviewIcon('switch', 'Switch to original line', 'M4 8h15m-4-4 4 4-4 4M20 16H5m4-4-4 4 4 4')}
          ${reviewIcon('restart', 'Restart lesson', 'M4 11a8 8 0 1 1 2 6M4 5v6h6')}
        </div>
        ${renderShogiSaves()}
        <label class="shogi-page-finished" data-shogi-finished><input type="checkbox" disabled>Finished</label>
        ${renderBoardTools()}
        <div class="shogi-lesson-review" data-shogi-learn-review hidden>
          <p data-shogi-learn-reply hidden><strong></strong><span></span></p>
          <details class="shogi-reference shogi-related-lessons" data-shogi-learn-related hidden>
            <summary>Related lessons</summary><ul></ul>
          </details>
          <details class="shogi-reference" data-shogi-learn-history hidden>
            <summary>Review moves played</summary><ol></ol>
          </details>
        </div>
        <details class="shogi-reference"><summary>Board help</summary>
          <div data-shogi-learn-basics hidden>
            <p>Your side plays from the bottom. <strong>Show move</strong> reveals the lesson move and why it works. <strong>Practice example</strong> loads another script, which can begin from a different board. <strong>Opponent reply</strong> returns to a choice in the current example and plays the reply you select. At the end of an example, the board offers an unplayed reply or the next example when one is available.</p>
            <p>Open a move under <strong>Review moves played</strong> to read why it was played or visit the board after it. Use <strong>Try from here</strong> on your turn to explore that position. The original line stays available through <strong>Switch to original line</strong>.</p>
            <p>If you try a move outside the lesson, the opponent replies. Some replies play out a short example before the board pauses. <strong>Return to your move</strong> restores the position before your choice. A <strong>drop</strong> places a piece from your hand on an empty square. A <strong>check</strong> attacks the king and must be answered immediately.</p>
          </div>
          <p>The numbers and letters around the board identify each square. Hover, focus, or tap a square named in the lesson to highlight it. Drag a piece to a highlighted square, or select the piece and then its destination. Hold an opponent’s piece to inspect its possible moves. You can use the arrow keys and Enter on the board.</p>
          <p>Show attacks uses teal dots for your attacks and red dots for your opponent’s. A square attacked by both sides shows the two dots side by side.</p>
          <p>Routes show verified winning examples. Match the CPU reply to your game. If it differs, enter the actual move to keep following your board.</p>
        </details>
      </aside>
    </div>
    <dialog class="shogi-lesson-intro" data-shogi-learn-intro aria-labelledby="shogi-intro-title" aria-describedby="shogi-intro-goal">
      <h2 id="shogi-intro-title" data-shogi-intro-title></h2>
      <p id="shogi-intro-goal" data-shogi-intro-goal></p>
      <dl class="shogi-intro-notes">
        <div><dt>Why it helps</dt><dd data-shogi-intro-benefit></dd></div>
        <div><dt>What to watch for</dt><dd data-shogi-intro-watch></dd></div>
        <div><dt>Study note</dt><dd data-shogi-intro-insight></dd></div>
      </dl>
      <details class="shogi-reference"><summary>Sources</summary><ul data-shogi-intro-links></ul></details>
      <div class="shogi-actions"><button type="button" class="shogi-primary" data-shogi-intro-start autofocus>Start lesson</button></div>
    </dialog>
    ${renderDojo()}
    ${renderShogiGlossary()}
    ${renderShogiAbout(icon)}
  </div>
</details>`;
}

module.exports = { renderShogiBoard, shogiBoardAsset };
