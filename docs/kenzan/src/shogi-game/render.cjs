const { renderShogiAbout } = require('./render-about.cjs');
const { renderDojo, renderShogiTable, renderShogiGlossary } = require('./dojo/render.cjs');
const { ui: dojoCopy } = require('./dojo/copy/index.mjs');
const { attackVariants } = require('./kenzan-tuning-copy.cjs');
const { renderShogiMarkLegend } = require('./board-mark-legend.mjs');
const { renderGuideAppearance } = require('../guide/render-appearance.cjs');
const artworkSets = require('../../data/shogi/artwork-sets.json');

const shogiBoardAsset = 'assets/shogi-board.js';
const icon = path => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${path}"/></svg>`;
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

function renderShogiArtworkPicker() {
  const choices = (field, art) => artworkSets.map(({ id, name }) => `<label class="shogi-artwork-choice">
    <input type="radio" name="shogi-${field}" value="${id}" data-shogi-preference="${field}">
    <span class="shogi-artwork-sample" aria-hidden="true">${art(id)}</span>
    <span class="shogi-artwork-name">${name}</span>
    <span class="shogi-artwork-mark" aria-hidden="true">${icon('m6 12 4 4 8-8')}</span>
  </label>`).join('');
  const board = id => `<img alt="" loading="lazy" data-shogi-artwork-board="${id}">`;
  const pieces = id => [['king', 'K'], ['rook', 'R']].map(([form, type]) => `<img alt="" loading="lazy" data-shogi-artwork-piece="${form}" data-shogi-artwork-set="${id}"${id ? '' : ` class="shogi-piece" data-type="${type}"`}>`).join('');
  return `<details class="shogi-artwork-picker" data-shogi-artwork-picker>
    <summary class="shogi-artwork-trigger">
      <span class="shogi-artwork-thumbnail" aria-hidden="true">${board('')}${pieces('')}</span>
      <span class="shogi-artwork-trigger-copy"><strong>Board &amp; pieces</strong><span data-shogi-artwork-selection></span></span>
      ${icon('m6 9 6 6 6-6')}
    </summary>
    <div class="shogi-artwork-columns">
      <div class="shogi-artwork-heading" id="shogi-board-artwork">Board artwork</div>
      <div class="shogi-artwork-heading" id="shogi-piece-artwork">Piece artwork</div>
      <div role="radiogroup" aria-labelledby="shogi-board-artwork" class="shogi-artwork-options">
        ${choices('boardArtwork', board)}
      </div>
      <div role="radiogroup" aria-labelledby="shogi-piece-artwork" class="shogi-artwork-options">
        ${choices('pieceArtwork', pieces)}
      </div>
      <label class="shogi-artwork-labels"><span>Latin labels</span><input type="checkbox" role="switch" data-shogi-preference="pieceLabels"></label>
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
          ${renderShogiArtworkPicker()}
          <label>Instructions<select data-shogi-preference="instructions">
            <option value="top">On top</option>
            <option value="beside">Beside the board</option>
          </select></label>
          <fieldset class="shogi-segmented" data-shogi-piece-color-choice>
            <legend>Piece colors</legend>
            <div>
              <label><input type="radio" name="shogi-piece-colors" value="off" data-shogi-preference="pieceColors"><span>Off</span></label>
              <label><input type="radio" name="shogi-piece-colors" value="types" data-shogi-preference="pieceColors"><span>By type</span></label>
              <label data-shogi-side-finish><input type="radio" name="shogi-piece-colors" value="sides" data-shogi-preference="pieceColors"><span>Ebony &amp; ivory</span></label>
            </div>
          </fieldset>
          <label><span>English names on hover</span><input type="checkbox" role="switch" data-shogi-preference="pieceNames"></label>
          <label><span>Show last-move arrow</span><input type="checkbox" role="switch" data-shogi-preference="showLastMove"></label>
          <label><span>Animate moves</span><input type="checkbox" role="switch" data-shogi-preference="animateMoves"></label>
          <label><span>Allow Undo in Free Play</span><input type="checkbox" role="switch" data-shogi-preference="allowUndo"></label>
          <label><span>Hints in Kenzan Free Play</span><input type="checkbox" role="switch" data-shogi-preference="rankedHints"></label>
          <label><span>Show engine search details</span><input type="checkbox" role="switch" data-shogi-preference="showSearchDetails"></label>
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
            <p class="shogi-engine" data-shogi-engine></p>
          </div>
          <strong class="shogi-move-title" data-shogi-message></strong>
          <p data-shogi-help></p>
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
        <p class="shogi-disposition" data-shogi-no-hand-rule hidden>Captured pieces leave play.</p>
      </div>
        <div class="shogi-choices" data-shogi-choices hidden></div>
        <div class="shogi-actions">
          <button type="button" class="shogi-primary" data-shogi-advance hidden>${icon(moveIcons.play)}<span data-shogi-advance-label>Play move</span></button>
          <button type="button" data-shogi-alternate hidden>${icon(moveIcons.different)}Different CPU reply</button>
          <button type="button" data-shogi-back>${icon(moveIcons.back)}<span data-shogi-back-label>Back</span></button>
          <button type="button" data-shogi-restart>${icon(moveIcons.restart)}Restart</button>
        </div>
        ${renderShogiSaves()}
        <label class="shogi-page-finished" data-shogi-finished><input type="checkbox" disabled>Finished</label>
        ${renderBoardTools()}
        <details class="shogi-reference"><summary>Board help</summary>
          <p>The numbers and letters around the board identify each square. Hover, focus, or tap a square reference to highlight it. Drag a piece to a highlighted square, or select the piece and then its destination. Hold an opponent’s piece to inspect its possible moves. You can use the arrow keys and Enter on the board.</p>
          <p>Show attacks uses teal dots for your attacks and red dots for your opponent’s. A square attacked by both sides shows the two dots side by side.</p>
          <p>Routes show verified winning examples. Match the CPU reply to your game. If it differs, enter the actual move to keep following your board.</p>
        </details>
      </aside>
    </div>
    ${renderDojo()}
    ${renderShogiGlossary()}
    ${renderShogiAbout(icon)}
  </div>
</details>`;
}

module.exports = { renderShogiBoard, shogiBoardAsset };
