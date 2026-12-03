const path = require('node:path');

// The Dojo Library asset, loaded on demand by the board it was built with.
const shogiLibraryAsset = 'assets/shogi-library.js';

// The board's loader names its Library by two literals (dojo/library-loader.mjs): the sibling file,
// used when the board knows its own URL, and the page-relative path. Publication can fingerprint the
// Library and point the board at that file, so a retained board keeps loading the Library it was built with.
function pointBoardAtLibrary(board, libraryUrl) {
  const sibling = path.posix.basename(shogiLibraryAsset);
  const literals = [[shogiLibraryAsset, libraryUrl], [sibling, path.posix.basename(libraryUrl)]];
  return literals.reduce((text, [from, to]) => {
    const quoted = JSON.stringify(from);
    if (text.split(quoted).length !== 2) throw new Error(`Expected one ${quoted} in the Shogi board`);
    return text.replace(quoted, JSON.stringify(to));
  }, board);
}

module.exports = { pointBoardAtLibrary, shogiLibraryAsset };
