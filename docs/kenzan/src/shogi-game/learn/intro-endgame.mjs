const checkAndMate = {
  title: 'Japan Shogi Association · Check and checkmate',
  url: 'https://www.shogi.or.jp/knowledge/shogi/04.php',
};
const endgameBasics = {
  title: 'Daisuke Nakagawa · Endgame tactics for beginners',
  url: 'https://isf.shogi.or.jp/en/event/y2021/entry-368.html',
};
const preparingMate = {
  title: 'JSA Eastern Mikawa branch · Preparing a mate',
  url: 'https://higashimikawashibu.jimdofree.com/%E8%A9%B0%E3%81%BF%E3%81%AE%E5%89%8D%E3%81%AE%E6%BA%96%E5%82%99/',
};

export const endgameIntros = {
  E1: {
    benefit: 'A gold close to an edge-bound king can give check and cover several exits at once.',
    watch: 'Check whether the king can take the gold or still has an escape on either side.',
    sources: [checkAndMate],
  },
  E2: {
    benefit: 'A block backed by a second defender can turn a rook check into a chance to win the rook.',
    watch: 'A blocker out of reach of your defenders can be taken while the rook keeps your king in check.',
    insight: 'When you are in check, first ask whether you can take the attacker, move your king, or put a piece in the way.',
    sources: [endgameBasics],
  },
  E3: {
    insight: 'A threat that would let you give mate next turn if the opponent ignored it is called tsumero.',
    watch: 'The opponent gets a turn first and can move the king away if they see the threat.',
    sources: [preparingMate],
  },
  E4: {
    benefit: 'A long-range lance check can push the king toward squares your other pieces cover.',
    watch: 'A lance too close to the king can be taken, and the king’s escape decides where your next check belongs.',
    sources: [checkAndMate],
  },
  E5: {
    benefit: 'Checks that leave only one escape at a time let you guide the king toward a cramped corner.',
    watch: 'Keep your pieces’ attack lines clear so you do not give the king a new way out.',
    sources: [endgameBasics],
  },
  E6: {
    benefit: 'Taking away support for a threatened drop can give your king a safe capture if that drop is played.',
    insight: 'Imagine it is already the opponent’s turn and look at which piece makes their mating drop safe.',
    sources: [preparingMate, endgameBasics],
  },
  E7: {
    benefit: 'A pawn already on the board can give mate when another piece guards it and the king has no escape.',
    watch: 'Dropping a pawn from your hand to give immediate mate is against the rules.',
    sources: [{
      title: 'Japan Shogi Association · Pawn-drop mate and pawn-push mate',
      url: 'https://www.shogi.or.jp/knowledge/shogi/05.php',
    }],
  },
  E8: {
    benefit: 'A knight jumps over intervening pieces, so the opponent cannot block its check.',
    watch: 'The king can still escape unless your other pieces cover the squares it would run to.',
  },
  E9: {
    benefit: 'A check from a distance can make a defender leave its post to block the attack.',
    watch: 'A piece dropped from hand may block on the very same square without moving the original defender.',
  },
  E10: {
    benefit: 'Offering a piece can be worthwhile when moving it clears a line your stronger piece needs.',
    watch: 'The king can decline the offer, so check whether the attack still works against a retreat.',
  },
  E11: {
    benefit: 'A capture with check gives you a piece to drop while the opponent has to answer the check.',
    watch: 'The king’s escape can change which of your pieces is best placed to finish.',
  },
  E12: {
    benefit: 'Escaping a check with the king can leave a piece in hand available for your counterattack.',
    watch: 'Even a safe square now may leave your king in check again after the opposing rook captures and promotes.',
    insight: 'Tanigawa preferred the escape that narrowed Nakahara’s replies, which let him calculate his attack more precisely.',
  },
  E13: {
    insight: 'A shogi proverb values an early king retreat at eight moves because getting to safety ahead of the attack can save time later.',
    watch: 'Moving along an edge helps against some attacks, but a lance can cut off that same route.',
  },
  E14: {
    benefit: 'A piece that blocks one check and gives another makes your opponent respond before pressing their attack.',
    watch: 'Check what happens if they capture your blocker as well as if they move their king.',
  },
  E15: {
    benefit: 'A promoted bishop can guard a diagonal and a neighboring straight square, covering two threats at once.',
    watch: 'A square that covers just one route can still leave room for the other drop.',
    insight: 'A shogi proverb recommends bringing a promoted bishop back toward your own king when you need a strong defender.',
  },
  E16: {
    benefit: 'A move that gives no check can still threaten mate against every legal reply, a situation called hisshi.',
    watch: 'Giving check too soon can send the king somewhere safe before your other pieces control the exits.',
    insight: 'One defense may stop your first mate while allowing a different one, so check what works after each reply.',
  },
  E17: {
    benefit: 'A long-range piece can guard your king and prepare a threat at the far end of the same line.',
    watch: 'An opponent who blocks that line can buy time to defend their own king.',
    insight: 'When both kings are under threat, compare how many moves each player needs to give mate before spending a turn on material.',
  },
  E18: {
    benefit: 'A check can buy a turn to deal with a threat while keeping pressure on the other king.',
    watch: 'Before switching to a capture, check whether your opponent’s original mating threat still works.',
    insight: 'Commentator Akira Inaba suggested that Saitō’s earlier use of his extra thinking time made it harder to judge mate for both kings late in the game.',
    sources: [{
      title: 'Shogi Japan Series · Akira Inaba’s semifinal commentary',
      url: 'https://www.jti.co.jp/culture/shogi/professional/schedule/2026/3-1/index.html',
    }],
  },
  H3: {
    benefit: 'A bishop drop backed by your silver can tempt a rook into a losing exchange.',
    watch: 'The king can step away instead, leaving a different opportunity along the opened diagonal.',
    insight: 'Kimura spent 57 minutes on this decision, and the tournament commentary examined both replies.',
  },
  H7: {
    benefit: 'Once your king is safe, a protected checking piece can drive the exposed enemy king away.',
    watch: 'If the opponent has covered your original line of attack, look for another way in before committing a major piece.',
    insight: 'Fujii later said that he looked for ways to pressure Nagase’s king because letting the difficult position continue would have made things worse.',
  },
  T1: {
    benefit: 'A run of sacrifices can move the king and its defenders until one open file finishes the mate.',
    watch: 'Every move must be check. White holds every piece not on the board and can block a long check with a drop.',
  },
  T2: {
    benefit: 'Dropping golds that will be captured can draw the defenders and the king onto the squares you need.',
    watch: 'Every move must be check. White holds every piece not on the board.',
  },
};
