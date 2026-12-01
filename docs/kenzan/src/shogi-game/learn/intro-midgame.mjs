const checkRules = 'https://www.shogi.or.jp/knowledge/shogi/04.php';
const pieceMovement = 'https://www.shogi.or.jp/knowledge/shogi/03.php';
const tactics = 'https://www.ihpc.se.ritsumei.ac.jp/hpc/papers/m14/nakagawa.pdf';

export const midgameIntros = {
  M1: {
    benefit: 'A pawn from your hand can draw a defender away so a more valuable piece becomes safe to take.',
    watch: 'If the opponent moves the piece you were aiming at, check what your pawn can take instead.',
  },
  M2: {
    benefit: 'A silver dropped between two targets can attack both in one move.',
    watch: 'The fork can fail if one target captures the silver or moves somewhere that protects the other.',
  },
  M3: {
    benefit: 'Moving a blocker can uncover a bishop check while the piece you moved creates a second threat.',
    watch: 'The opponent may block the check with the very piece you were hoping to win.',
    sources: [{ title: 'Japan Shogi Association · Ways to answer a check', url: checkRules }],
  },
  M4: {
    benefit: 'A well-placed pawn can promote on its next move and attack several nearby squares like a gold.',
    watch: 'Your opponent gets a turn to block or take the pawn, so check who protects it along the way.',
    insight: 'A promoted pawn goes back to being a pawn when captured, so trading it for a more valuable piece can be worthwhile.',
    sources: [{ title: 'Shogi Jotatsu · Pawn drops that threaten promotion', url: 'https://shogi-joutatsu.com/archives/1629' }],
  },
  M5: {
    benefit: 'A lance can check from far down an open column and attack a second piece once the king moves away.',
    watch: 'If the king stays near the rook, it may be close enough to take your lance after the capture.',
    sources: [{ title: 'Seiya Nakagawa · Lance skewers', url: tactics }],
  },
  M6: {
    benefit: 'A pawn can block a rook’s line, and a nearby defender can make taking that pawn costly.',
    watch: 'Count who can take back on the blocking square, since a pawn that stands alone may be captured with another check.',
    insight: 'You can block a rook, bishop or lance because it needs a clear path, while a knight jumps past anything you put in the way.',
    sources: [{ title: 'Japan Shogi Association · Blocking a check', url: checkRules }],
  },
  M7: {
    benefit: 'An ordinary knight can jump over other pieces to attack the king and a valuable piece at once.',
    watch: 'Promotion changes the knight’s movement, so check whether you would lose the jumps you still need.',
    sources: [{ title: 'Japan Shogi Association · Knight movement and promotion', url: pieceMovement }],
  },
  M8: {
    benefit: 'A piece that would expose its king to check by moving cannot take back, even when it normally reaches the square.',
    watch: 'Once the king steps out of the rook’s line, that defender is free to move again.',
    sources: [{ title: 'Japan Shogi Association · A defender pinned to its king', url: checkRules }],
  },
  M9: {
    benefit: 'Offering pawns in succession can pull an opposing pawn down the column and open a path to promotion.',
    watch: 'If the opponent leaves the pawn where it is and brings over another defender, check who guards your promotion square.',
    insight: 'Count the pawns in your hand before starting. The basic pattern needs one to draw the defender and another to advance behind it.',
  },
  M10: {
    benefit: 'A pawn several pieces can capture gives you a way to break up a defense that currently works together.',
    watch: 'Each capture changes a different line of attack, so see which target your rook can safely reach before it moves.',
  },
  M11: {
    benefit: 'An edge-pawn trade can make room for a lance to advance with another piece ready to take back.',
    watch: 'A defensive pawn drop can put the next capture beyond your knight’s reach, so check how far your support extends.',
    insight: 'Commentating on Shimizu’s Women’s Ōi game, Akihiro Murata considered spending an extra pawn to force the edge open.',
  },
  M12: {
    benefit: 'Dropping a pawn one square back can let you capture an advancing pawn as soon as it promotes.',
    watch: 'If a silver comes forward to protect the promotion square, your pawn needs a defender of its own.',
  },
  M13: {
    benefit: 'A bishop can put pressure on a loose piece from a distance and make the opponent spend a turn defending it.',
    watch: 'A rook coming over to guard the target can make an immediate capture unsafe, while a pawn elsewhere may still threaten to promote.',
    insight: 'In the full game, Itodani later used his promoted bishop to keep his position secure while attacking from the edge.',
  },
  M14: {
    benefit: 'A guarded rook drop in your own camp can shield the pieces an invading rook is aiming at.',
    watch: 'If the opposing rook retreats, the trade is off and your rook may be most useful staying back while you develop another piece.',
    insight: 'In the source diagram, taking back with the gold also shut out another rook drop in the defending camp.',
  },
  M15: {
    benefit: 'Covering a silver’s retreat squares can make it vulnerable even when it looks safe in the center.',
    watch: 'The silver can leave before the trap closes, so be ready to keep the space you gained even if you win no piece.',
    insight: 'A silver can step backward only on the diagonals, so an empty square straight behind it gives it no escape.',
    sources: [{ title: 'Japan Shogi Association · Silver movement', url: pieceMovement }],
  },
  M16: {
    benefit: 'A sacrifice can draw a piece onto a bishop’s diagonal, and a check can buy time to capture it.',
    watch: 'If the opponent refuses the offer, look again for a safe attack and watch for a bishop drop aimed at your rook.',
  },
  M17: {
    benefit: 'A silver placed in front of an enemy knight can defend against jumps in either direction.',
    watch: 'Before you take the knight, check whether another enemy piece can take back on its landing square.',
    insight: 'A knight jumps over other pieces, so focus on the squares where it can land.',
    sources: [{ title: 'Japan Shogi Association · Knight movement', url: pieceMovement }],
  },
  M18: {
    benefit: 'Moving a bishop before a pawn promotes can take away its target and clear a line for your rook.',
    watch: 'The pawn may still advance or another piece may chase the bishop, so leave your rook a clear path when you move.',
    insight: 'In Arakippe’s example, two attacks reached the same bishop, so moving it weakened both.',
  },
  M19: {
    benefit: 'Threatening a piece of equal value elsewhere can give you a fair trade instead of a retreat.',
    watch: 'If your opponent saves the piece you threatened, check whether your own piece still needs to move.',
    insight: 'In the tournament example, the bishop also looked past the silver toward a gold and could stay useful after the trade.',
  },
  M20: {
    benefit: 'Choosing which piece captures can leave your gold near the king to answer a second attack.',
    watch: 'Several captures may stop the first check, so look at which squares each defender would leave open afterward.',
    insight: 'Kubo’s example also turns on which piece the attacker gets in hand, since a silver drop and a gold drop threaten different squares.',
  },
  H1: {
    benefit: 'Habu’s silver offer threatens a valuable capture and sets up a bishop check if Kato takes it.',
    watch: 'Kato can leave the silver in play and step his king off that diagonal, so the outcome depends on his reply.',
    insight: 'Kato was close to promoting a pawn near Habu’s king, so Habu had little time for a slow buildup.',
  },
  H2: {
    benefit: 'Fujii uses a pawn that looks free to tempt a gold away from a square his bishop can use.',
    watch: 'Masuda can move the threatened knight instead, so the pawn’s value depends on what your other pieces can do next.',
    insight: 'This position is from the game in which Fujii recorded his 29th consecutive win.',
  },
  H4: {
    benefit: 'Fujii uses a silver from hand to guard the gold without giving up the squares the gold already covers.',
    insight: 'The tournament commentators found the silver drop unusual, and Fujii said afterward that he was unsure about it.',
  },
  H6: {
    benefit: 'A pawn trade can open a column for the rook as soon as the opposing rook shifts away from it.',
    watch: 'Sugai counterattacks through the center, so consider what the enemy rook can do on its new column.',
  },
};
