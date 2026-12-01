// The lesson entries supply the references unless an intro adds a source here.
export const openingFormationIntros = {
  O18: {
    benefit: 'Trading rook pawns gives both players a pawn in hand. A low rook can support a developing silver, while a higher rook can defend across the board.',
    watch: 'A pawn or piece that steps into the rook’s row can cut off that long defense. Recheck it before relying on the rook to cover the other wing.',
  },
  O19: {
    benefit: 'Developing the right silver gives you a way to fight White’s central pawn while keeping your rook on its own side.',
    watch: 'An immediate rook-pawn trade while both bishops face each other allows a bishop drop that attacks your rook and silver at the same time.',
  },
  O20: {
    benefit: 'The early bishop exchange gives you a bishop to drop against two pawns, even before the kings have built shelter.',
    watch: 'White has a bishop in hand too. A counter-drop can cover one target and attack your bishop at the same time.',
  },
  O1: {
    benefit: 'Opening the diagonal gives your bishop more squares to attack without moving it.',
    watch: 'If White opens the same diagonal from the other end, either side can take the other bishop.',
    sources: [
      { title: 'ShogiGame · Opening the bishop diagonal', url: 'https://shogigame.org/learn/tutorial/opening' },
      { title: 'Shogi Joutatsu · When to open or close the bishop diagonal', url: 'https://shogi-joutatsu.com/archives/4717' },
    ],
  },
  O2: {
    benefit: 'A safe pawn trade clears the rook’s path and gives you a pawn you can drop later.',
    watch: 'Check the exchange square first, since an enemy bishop that can reach it could take your rook.',
    insight: 'Both sides lose their original pawn on that column, so each can drop a pawn there without breaking the two-pawns rule.',
    sources: [
      { title: 'Japan Shogi Association · The two-pawns rule', url: 'https://www.shogi.or.jp/knowledge/shogi/05.php' },
    ],
  },
  O4: {
    benefit: 'An advancing silver can take the pawn while the rook backs it up from behind.',
    watch: 'The silver takes several turns to arrive, giving White time to reinforce the exchange square or attack on the other side.',
    sources: [
      { title: 'Japan Series · Rook and silver in Climbing Silver', url: 'https://www.jti.co.jp/culture/shogi/guide/08/index.html' },
      { title: 'Shogi Shack · Climbing Silver lines and defenses', url: 'https://shogishack.net/kifu-resources/shogi-openings/primitive-climbing-silver.html' },
    ],
  },
  O5: {
    benefit: 'Preparing the recapture lets you keep a defender near the king and gain a bishop to drop later.',
    watch: 'White gets a bishop in hand too, so check for drops that could attack your king or two pieces at once.',
    sources: [
      { title: 'Shoginote · Bishop Exchange and preparing for drops', url: 'https://shoginote.com/kakugawari/basic-bogin' },
    ],
  },
  O6: {
    benefit: 'Yagura builds a strong front with two golds and a silver while the rook stays active on the other side.',
    watch: 'An early rook-pawn advance can make you guard the exchange square before you finish the castle.',
    sources: [
      { title: 'Japan Series · Gold Yagura’s front defense', url: 'https://www.jti.co.jp/culture/shogi/guide/08/index.html' },
    ],
  },
  O7: {
    benefit: 'Taking the side pawn gives you an extra pawn to drop in a position with two open rook files.',
    watch: 'White’s advanced rook can still enter your side, so make sure your own defense holds before moving your rook again.',
  },
  O8: {
    benefit: 'Two silvers around the center pawn give you a base from which the rook can join an attack.',
    watch: 'If White builds the same shape, look at which side each bishop covers before choosing where the rook should fight.',
  },
  O9: {
    benefit: 'You can develop both silvers early and wait to decide what to do with the bishop.',
    watch: 'An enemy silver can join the rook against your left side before you are ready, so watch its route.',
  },
  O10: {
    benefit: 'Your rook and bishop work together on the left while your king shelters on the right.',
    watch: 'If a silver joins White’s advancing rook pawn, you may need to defend that side before finishing the castle.',
    insight: 'The name counts columns from your left. The board labels that third column file 7.',
  },
  O11: {
    benefit: 'A rook behind your center pawn can support its advance and give you a place to build an attack in the middle.',
    watch: 'If White’s pawn claims the middle first, pushing straight into it lets White take yours.',
    insight: 'Look for file 5, the column that runs through the middle of the board.',
  },
  O17: {
    benefit: 'The advancing silver takes over from the center pawn, clearing the rook’s path into White’s side.',
    watch: 'A second defender can stop the attack. Because your king is still on its starting square, watch for a counterattack on the flank too.',
    insight: 'With one defender on 5c, the silver and rook can trade through. With two defenders, use a pawn to hold the ground you gained and bring another piece into the attack.',
  },
  O12: {
    benefit: 'Lining up the rooks makes a pawn trade a chance to open a path for your bishop or rook.',
    watch: 'The checking attack depends on the opposing king staying on the bishop’s diagonal.',
  },
  O13: {
    benefit: 'Developing the silver early protects a pawn the opposing rook could otherwise take across the board.',
    watch: 'If White trades pawns early, check what the opposing rook and bishop can now reach before moving your own rook.',
  },
  O14: {
    benefit: 'The withdrawn bishop can support an advancing silver while your rook stays on its usual file.',
    watch: 'White can open the rook file on the other side first, so be ready to defend before sending your silver forward.',
  },
  O15: {
    benefit: 'Your rook and silver can work with the pawn to concentrate force on one column.',
    watch: 'White can start the pawn trade before your rook arrives, so check whether your silver can help.',
  },
  O16: {
    benefit: 'The early bishop drop threatens promotion and can give you time to win a pawn.',
    watch: 'Winning a pawn costs several turns with one piece, and White still has a bishop ready to drop.',
    insight: 'The bishop can start on a new diagonal because placing it from your hand bypasses its usual path.',
  },

  F1: {
    benefit: 'A short build places two guards near your king while the rook stays ready to fight.',
    watch: 'The front has fewer guards, and a bishop exchange gives White new ways to attack with a drop.',
    insight: 'If play stays quiet, the Boat can be the first stage of a deeper corner castle called Static Rook Anaguma.',
    sources: [
      { title: 'Shogi Rule · Building Anaguma from Boat', url: 'https://www.shogi-rule.com/kakoi_ibishaanaguma/' },
    ],
  },
  O3: {
    benefit: 'Mino protects the king from sideways attacks while your rook works on the opposite wing.',
    watch: 'If White’s rook pawn advances quickly, guard the exchange square before spending more turns on the castle.',
    sources: [
      { title: 'Japan Series · Mino’s side defense', url: 'https://www.jti.co.jp/culture/shogi/guide/08/index.html' },
    ],
  },
  F2: {
    benefit: 'The golds and silver overlap to protect the front while the king settles behind them.',
    watch: 'If White attacks the pawn blocking the bishop’s diagonal, protect that line before walking the king into it.',
  },
  F3: {
    benefit: 'A lance shelters the corner and both golds reinforce the silver at the castle entrance.',
    watch: 'The king has little room to escape if its guards give way, so pay attention to attacks on the edge.',
  },
  F4: {
    benefit: 'Two golds support the silver across the front, and the castle can grow into Yagura later.',
    watch: 'A quick rook-pawn advance can make you stop the build and defend the exchange square first.',
  },
  F5: {
    benefit: 'Left Mino shelters the king across from your rook while the rook keeps its starting file.',
    watch: 'White can still threaten the king with pressure straight down its file.',
    insight: 'In the higher Watchtower version, your bishop stays home and the king sits above the long diagonal.',
  },
  F6: {
    benefit: 'The king keeps room to move, and a clear back row lets the rook cross over to help either side.',
    insight: 'Recognize Right King by looking for the king and rook on the same side, with the rook on the back row.',
  },
  F7: {
    benefit: 'Rearranging the silver and golds makes the Mino castle harder to attack from the front.',
    watch: 'The upgrade takes extra turns, and the stronger front can still leave room for drops behind the castle.',
    insight: 'The name comes from the silver standing directly above the king, like a crown.',
  },
  F8: {
    benefit: 'The lance, silver, and golds shelter the king in the corner while the rook works across the board.',
    watch: 'If White is closing a tight corner castle too, consider preparing an edge attack before adding the last defender.',
    insight: 'This uses the same corner defense as Static Rook Anaguma. Here the rook’s shift leaves the right side for the king.',
    sources: [
      { title: 'Japan Series · Ranging Rook and the Anaguma castle', url: 'https://www.jti.co.jp/culture/shogi/guide/08/index.html' },
    ],
  },
  F9: {
    benefit: 'Adjacent golds give the king a compact shelter when both sides have shifted their rooks.',
    watch: 'If White attacks the king’s side before the golds are connected, use the silver to cover the gap first.',
  },
  F10: {
    benefit: 'A nearby gold and silver protect the king quickly and leave pieces free to mount an early attack.',
    watch: 'If White’s silver rushes through the center, keep your own silver close enough to help defend.',
  },
  F11: {
    benefit: 'The king tucks into the knight’s old square behind a silver and two golds while the rook stays free to attack.',
    watch: 'If White’s rook-side pawn is already close to yours, you may need to defend before the king can settle.',
    insight: 'The quicker Peerless Golds setup is available if White starts the fight while you are still building.',
  },
  H5: {
    benefit: 'Moving the rook across the back row lets you threaten the wing where Ito has placed her king.',
    watch: 'Ito’s rook can still open a fight on the opposite wing, so keep checking which piece can recapture.',
    insight: 'Nishiyama switched her rook on move 39, after Ito changed her Left Mino into a corner castle.',
  },
};
