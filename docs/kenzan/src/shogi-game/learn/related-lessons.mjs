const connections = [
  {
    from: 'F1', to: 'M23',
    next: 'Build the same Boat Castle against Nukesaku. Keep your king sheltered on the left while your rook changes files to attack on the right.',
    previous: 'Practice the king, gold, and silver placement on its own before playing the full game again.',
  },
  {
    from: 'O2', to: 'M23',
    next: 'Try the pawn trade in a full ranked game. Nukesaku’s bishop covers 2d, so taking back with the rook costs you the rook.',
    previous: 'Compare the two defenses to a rook-pawn advance and see when the trade on 2d is safe.',
  },
  {
    from: 'M4', to: 'M23',
    next: 'Use a rook to support the pawn this time. Drop it on 3d and promote with check to start the attack.',
    previous: 'Practice turning a captured pawn into a promoted pawn with support from another piece.',
  },
  {
    from: 'M1', to: 'M23',
    next: 'Apply the same idea against a different defender. Give up a bishop with check to draw the king away from its gold.',
    previous: 'Practice using a pawn to draw a defender away in a smaller position.',
  },
  {
    from: 'E1', to: 'M23',
    next: 'See how a promoted rook protects a gold drop, then use the gold to protect the rook on the next check.',
    previous: 'Practice the closing idea in one move. Drop a gold where another piece guards it from the king.',
  },
  {
    from: 'O11', to: 'O3',
    next: 'Build Half Mino on the right while your rook works in the middle. Follow the king and silver moves in this lesson. Keep your rook on 5h and your gold on 4i.',
    contested: 'This line leaves your king on 4h. When White gives you time, continue through 3h to 2h, then bring the silver from 3i to 3h. Stop at Half Mino. The gold on 4i guards the silver, and your central rook still needs 5h.',
    previous: 'Try the same king and silver shelter with Central Rook. Stop at Half Mino when your rook is still on 5h, the square used by the second gold in this lesson.',
  },
  {
    from: 'O11', to: 'F9',
    next: 'If White shifts its rook to file 3, your usual Mino side is in the line of attack. Compare Peerless Golds in a game where both rooks move.',
    previous: 'Try the same Central Rook opening against a rook that stays on its starting file. Half Mino gives you a simpler shelter when the fighting is on the other wing.',
  },
  {
    from: 'O10', to: 'O3',
    next: 'You built Mino while your rook fought on the seventh file. Rehearse the same king and silver setup with the rook one file closer to the middle.',
    previous: 'Move the rook to the seventh file and use the same Mino shelter. Notice how the bishop on 7g guards the square in front of White’s advanced rook pawn.',
  },
  {
    from: 'O12', to: 'O3',
    next: 'Your king and right silver already make Half Mino. Practice the full Mino shape, where a second gold joins them on 5h.',
    previous: 'Keep the same king and silver setup after moving your rook all the way to the eighth file to meet White’s rook.',
  },
  {
    from: 'O3', to: 'F7',
    next: 'If White gives you time to develop, build higher around the king. The Silver Crown adds protection from the front.',
    previous: 'Learn the basic Mino shelter first. In a game, you can keep Mino if White attacks before you have time to move the guards forward.',
  },
  {
    from: 'O13', to: 'F13',
    next: 'Replay the same opening moves, then build Right Yagura against White’s rook on file 3. See why the gold at 4g must be ready before you push the pawn.',
    previous: 'Practice how both rooks and your left silver reach the starting position for this castle.',
  },
  {
    from: 'O15', to: 'F10',
    next: 'This opening ends with your king on 7h, silver on 6h, and gold on 7i. Practice that same Elmo shelter against a rook on a different file.',
    previous: 'Build this same Elmo shelter while lining up your own rook and silver for an attack on file 4.',
  },
  {
    from: 'O18', to: 'F12',
    next: 'Try a different Double Wing Attack plan from the same six opening moves. Tuck the king one step forward in a Central House and keep a knight available for the right wing.',
    previous: 'Start with the same rook-pawn advances and defending golds. Compare a Central House with retreating your rook and bringing a silver into the attack.',
  },
  {
    from: 'O6', to: 'F2',
    next: 'Your golds and silver already outline Yagura. Practice moving the bishop out of the entrance so the king can reach 8h.',
    previous: 'See how Yagura develops with the rook still on its starting file and White building toward a similar shelter.',
  },
  {
    from: 'F4', to: 'O6',
    next: 'Follow the same first 15 moves into the Yagura opening. The front gold and the left silver then step forward to build the taller shelter.',
    previous: 'Pause after the king steps to 6i. The two golds and the silver between them already make a Crab Castle and can stay there if White attacks early.',
  },
  {
    from: 'F1', to: 'F3',
    next: 'Start from the same Boat setup. If White builds slowly, move the bishop aside and walk the king into the corner behind the lance.',
    previous: 'Rehearse the Boat Castle that gives you a first layer of safety on the way to Anaguma.',
  },
  {
    from: 'F2', to: 'O4',
    next: 'Gold Yagura shelters your king on the left, leaving your right rook and silver free to attack together. Practice how the silver takes over the rook-pawn exchange when the exchange square is safe.',
    previous: 'For a longer attack, shelter the king on the left while your right rook and silver work together. Gold Yagura is one way to divide those jobs.',
  },
  {
    from: 'O10', to: 'H5',
    next: 'Nishiyama started with Third-File Rook and Mino. When the opponent’s king reached the far corner, she used the open back row to bring her rook across to that side.',
    previous: 'Rehearse the Third-File Rook and Mino setup Nishiyama developed before she switched wings.',
  },
  {
    from: 'F8', to: 'H6',
    next: 'See how this corner shelter holds up while the rooks move to different files. You play Fujii against a Ranging Rook Anaguma like the one you built.',
    previous: 'Build the kind of corner shelter Sugai used so you can see where its guards come from and why the fight shifts away from the king.',
  },
  {
    from: 'F3', to: 'M11',
    next: 'Your king is well covered in the corner, so the edge is worth watching. Play the attacking side and see what changes when a knight can take back behind the lance.',
    previous: 'See the edge from the defender’s side. When your king is tucked into an Anaguma, check whether an edge exchange would bring the attacker’s lance into its line.',
  },
  {
    from: 'O6', to: 'H4',
    next: 'Fujii and Watanabe began with Yagura. See how Fujii kept a gold in place with a silver drop after a bishop cut across the shelter.',
    previous: 'Practice the Yagura setup that shaped this fight. It explains why keeping both golds where they were mattered to Fujii.',
  },
  {
    from: 'O2', to: 'O4',
    next: 'Try supporting the same rook-pawn exchange with a silver. Let it take on 2d while your rook backs it up.',
    previous: 'Compare exchanging on file 2 with the rook alone. You still gain a pawn, but you have to find a safe retreat for the rook.',
  },
  {
    from: 'O2', to: 'F1',
    next: 'If White shifts its rook, practice moving your king toward the bishop while keeping your rook on file 2. If White keeps pushing on file 8, deal with that threat before moving your king that way.',
    previous: 'Practice making a pawn exchange on the rook’s side while keeping the opposite wing free for your king’s shelter.',
  },
  {
    from: 'O2', to: 'M4',
    next: 'The exchange gives you a pawn in hand and clears your own pawn from file 2. When a useful landing square opens, drop that pawn where another piece can protect it on the way to promotion.',
    previous: 'Practice a rook-pawn exchange to gain a pawn in hand and open a file where you can later drop it.',
  },
  {
    from: 'O3', to: 'M4',
    next: 'Once your king is sheltered, look for attacks that keep your castle guards in place. With a pawn in hand and a free diagonal for your bishop, you can give the pawn cover as it promotes.',
    previous: 'Build a castle on the wing away from the attack. That leaves your rook and bishop free to work with the pawn while the golds and silver protect your king.',
  },
  {
    from: 'O5', to: 'M16',
    next: 'After the exchange, watch for a bishop drop that checks the king and attacks another piece. This lesson shows how offering a silver can clear the diagonal for that drop.',
    previous: 'Practice the opening exchange that gives both sides a bishop in hand. Look for empty diagonals and guard your own camp before setting up a drop.',
  },
  {
    from: 'O5', to: 'H3',
    next: 'See what a bishop from an early exchange can do in a real game. Kimura’s drop set up a sideways capture after the bishop promoted.',
    previous: 'Learn how a bishop exchange gives you the bishop in hand for a later drop. Check who can take it before choosing a diagonal.',
  },
  {
    from: 'M16', to: 'H3',
    next: 'Kimura also used a bishop in hand to attack on two lines. In his game, a silver made the rook reluctant to capture the bishop, and promotion gave the bishop its sideways reach.',
    previous: 'Practice using a silver and a bishop drop in a smaller position. The drop checks the king and aims at a silver on a different diagonal.',
  },
  {
    from: 'O16', to: 'M13',
    next: 'Compare your early bishop drop for a pawn with a quieter long-range drop in a real game. Satō chose a safe diagonal so his bishop could keep a silver under pressure.',
    previous: 'Try an earlier use of a bishop in hand. Your drop takes an exposed pawn, then the bishop returns to safety.',
  },
  {
    from: 'O17', to: 'M8',
    next: 'A rook on the fifth file can pin a defender if the king is still behind it. Practice checking whether that piece can legally leave the file before you capture.',
    previous: 'Put the rook on the center file in an opening and look for the condition this tactic needs: an open line to the opposing king.',
  },
  {
    from: 'O4', to: 'M15',
    next: 'Practice the defense when the attack is coming at you. Take away the silver’s retreat squares before using a defended pawn to trap it.',
    previous: 'Play the attacking side of a silver advance. Look ahead for pawns that could cut off the silver before it can return to safety.',
  },
  {
    from: 'M6', to: 'E2',
    next: 'Use the same idea against an endgame rook check. Drop a piece where it blocks the line and your king can take the rook if it captures.',
    previous: 'Try the same defended block with a pawn. The gold behind it can take the promoted rook without exposing your king.',
  },
  {
    from: 'M14', to: 'E14',
    next: 'The same rook drop can do two jobs when the kings are aligned. Block the check and threaten the other king with the rook you just placed.',
    previous: 'Learn to meet an invading rook with a guarded rook drop. When your rook also checks the other king, you can turn that defense into an attack.',
  },
  {
    from: 'M4', to: 'E16',
    next: 'You made a tokin, a pawn that moves like a gold. Now use a tokin and a rook to leave the opponent no way to escape mate on your next turn.',
    previous: 'Practice making a tokin and giving it protection. That is the kind of piece that delivers the final check in this mate.',
  },
  {
    from: 'P3', to: 'M7',
    next: 'Practice deciding when the knight should keep its jump. Waiting to promote lets it attack two pieces from a square a gold could never reach in one step.',
    previous: 'Start with the knight’s two forward jumps. Compare the squares it reaches before and after promotion.',
  },
  {
    from: 'M7', to: 'E8',
    next: 'Use the knight’s jump to give the final check. The king is boxed in, and the opponent cannot put a piece between it and the knight.',
    previous: 'Learn when to keep a knight unpromoted so its jump still reaches the square you need.',
  },
  {
    from: 'M5', to: 'E4',
    next: 'A long-range lance check can also set up mate. This time, wait to see where the king goes, then use the gold to cover its remaining escape.',
    previous: 'See another way to use a long-range lance check. The king has to move out of the way, leaving its rook behind on the same line.',
  },
  {
    from: 'M11', to: 'E4',
    next: 'Practice an edge attack with the king already on the lance’s file. Use a lance check to force the king away, then place the gold according to where the king goes.',
    previous: 'Practice opening the edge file first. Check which pieces can take back before using the lance to continue the attack.',
  },
  {
    from: 'M19', to: 'E17',
    next: 'Apply the idea of answering a threat with one of your own to a mating race. One bishop drop can guard your king and support the gold that threatens mate.',
    previous: 'Practice the same timing with threats to pieces instead of kings. Retreat your bishop to attack the silver while White’s pawn threatens yours.',
  },
  {
    from: 'P1', to: 'M2',
    next: 'Practice another silver fork, an attack on two pieces at once. Compare White’s escape moves before deciding which piece you can take.',
    previous: 'Learn why a silver can attack on a diagonal that a gold cannot use. Then use those steps to attack two pieces at once.',
  },
  {
    from: 'M22', to: 'E20',
    next: 'Try a later position from the same Tanigawa study. The knight is part of the attack, but a missed king escape changes whether it leads to mate.',
    previous: 'Compare an earlier choice about developing your last knight in the same Tanigawa study.',
  },
];

export function relatedLessonsFor(lessonId, { moves = [] } = {}) {
  const suggestions = [];
  for (const { from, to, next, previous, contested } of connections) {
    if (from === lessonId) {
      const reason = contested && moves[3] === '5c5d' ? contested : next;
      suggestions.push({ id: to, reason });
    }
    if (to === lessonId) suggestions.push({ id: from, reason: previous });
  }
  return suggestions;
}
