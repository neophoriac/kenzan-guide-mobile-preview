# How we found the shortest winning routes

*About the Kenzan shogi guide · 28 November 2026*

Kenzan includes a shogi minigame. Shogi is Japanese chess. In a standard game each side starts with 20 pieces, and a captured piece can later be dropped back onto the board by whoever captured it. Kenzan’s challenge matches can change the starting pieces, and in Challenge 4 captured pieces leave play instead of being dropped. The goal is checkmate, which means trapping the opposing king so it cannot escape. You play as Kiryu in 11 special challenge matches and against 31 ranked opponents, from 10th kyu beginners up to the Shogi King. Some matches start with the computer moving first, and some let either side start, which gives 76 match-and-first-mover combinations. A win is easy to describe but can take dozens of moves, so we set out to find the shortest win we could for every combination and to prove each one works against the game’s real opponent. Lengths on this page count only Kiryu’s moves, so a 15-move route means 15 turns for you.

## Our hypothesis: opponents have habits

Each ranked opponent has a one-line description in the game. Kantaro is “weak but defensively strong,” Tarosuke has an “attacking style but hard to read,” and Houo, the 10th dan, is a “defensive master” who uses the Left Mino castle. A castle is a standard shogi formation that tucks the king behind a wall of gold and silver pieces. We suspected these descriptions were more than flavor text. If the computer really has habits, we could plan openings around them.

That suggested two ideas. If opponents with similar habits respond similarly, a plan that beats one might beat another. And if we knew what an opponent tends to do, we could choose openings that exploit it. We treated both as hypotheses to test, not as facts.

## What the game’s code revealed

To test the idea we read the opponent’s code. Every opponent is built from a few settings:

- **Playing profile.** One of 11 rule sets. A profile can add small bonuses or penalties to particular moves, change how the computer rates where its pieces stand, or do both, and several profiles share the same placement ratings.
- **Search depth.** The maximum number of half-moves it looks ahead, where a half-move is one action by one side. Kantaro looks one ahead, while Houo looks up to six, or three turns each.
- **Attack variant.** How much weight it gives to the best piece exchange available and, later in the game, to where pieces stand near the two kings.
- **Variety.** How often it skips extra attack checks while ordering which moves to examine first. This is one source of randomness, and some profiles also draw their own random bonuses, even at variety 0.
- **Resignation mode.** When it gives up. Some opponents never resign, and others resign once their position looks hopeless.

The profile bonuses explained several descriptions. Profile 8, which Kantaro uses, gives each eligible pawn move its own random bonus, so which opening he plays depends on those draws. Profile 10, shared by Houo and Yujiro among others, gives a small bonus (+5) for moving White’s pawn off 3c and a 10-point penalty for moving a pawn that has reached 2d or 3d. (Shogi squares are named by file and rank, so 3c is file 3, rank c.) This nudges it away from simply pushing pawns forward. The settings also showed which opponents were related. Challenge 10 shares four settings with Yujiro, whose description says he cleverly manipulates rooks: profile, attack variant, variety and resignation mode. It differs in search depth (4 versus his 5), in its starting board, and in who moves first.

Transfers sometimes worked. Kyuhei and Torachiyo share a profile, and in one test their first six replies matched, so an adapted line beat Kyuhei in 14 moves. Matching openings also helped Kotetsu and Kyubei. Transfers also failed. In another first-mover case Kyuhei moved his rook early and the borrowed plan collapsed. The bonuses are small, so they can decide between moves that look about equally good, and a capture or checkmate threat can override them. So we used each habit to choose what to test, never as a script.

## Methodology

**1. Start from a known win.** We transcribed winning lines that players had published or recorded on video, and replayed them to confirm they worked. Each match and first mover is its own case. Two goals came up repeatedly: shorten the best win for a case, which lets us change the opening freely, or shorten the win after one specific computer reply, which requires keeping every earlier move fixed.

**2. Run the real opponent.** We built a test program that runs the game’s own opponent code offline, so every reply came from the real computer and not an imitation. A board position alone is not enough to reproduce a reply, because the computer also carries hidden state: its search memory, its random numbers and a timer. So the program can save a checkpoint, a snapshot of about 43 MB of the game’s memory that includes all of that, and try up to 16 different moves from it. We also optimized the program, because each opponent reply is slow. Across five benchmark tests, the total time fell from 65.8 to 39.7 seconds, about 40% less.

**3. Gather move ideas.** Our own tactical ideas came first: pushing a pawn earlier, recapturing at a better moment, luring a defender away, or dropping a piece to seal the king’s escape squares. Then we asked shogi engines, programs that play shogi at a very high level. We used Fairy-Stockfish, a version of the chess engine Stockfish that also plays shogi, along with YaneuraOu and Gikou, two established shogi engines. We also used KomoringHeights, which specializes in finding forced checkmates.

Some engines score positions with hand-written rules, and others use a neural network, a model trained on many games. In one comparison all four agreed on only 8 of 19 positions. At six of the 19, neural Fairy-Stockfish’s first choice fell outside classical Fairy-Stockfish’s top three. We therefore kept the disagreements as extra candidates to test. We also trained a small model on our own results to rank candidate moves, which found a 23-move win against Houo. An ordinary engine later found a 17-move one, so the model showed no clear advantage.

**4. Branch earlier and compare fairly.** We looked for savings at earlier and earlier turns. In matched comparisons, each method started from the same opening, opponent setting, seed and simulated clock and got an equal time budget, though some trials used depth or node limits instead. Early on, 10 of the 76 starts could be won in 15 moves or fewer. Some rounds of tests pushed that count up, and some found no improvement. A sweep of the long routes brought it to 35, and later work brought it to 47.

**5. Verify everything.** Our strictest check is a paired verification. We replay a route from move one against the unmodified opponent and confirm that its replies, boards, ordered lists of legal moves, scores and search records match our original discovery run. This covers 237 of the 357 wins, and each of those has a receipt that records exactly which files, settings and moves produced it. Every route has source evidence, and the final section explains what backs the others. A separate rules checker confirms every move is legal and that each checkmate is real. When an opponent resigns, that decision comes from the original code. The guide’s route catalogue is rebuilt and tested from those records.

## Complications

**Randomness.** The same position can draw different replies depending on the seed, the starting value of the opponent’s random numbers, and on the timing of its search. Kantaro, moving first, can open ten different ways. We swept many seeds and clock settings across all 14 challenge starts and 61 ranked starts to catalogue the replies the game can produce. That turned up 70 replies our first routes did not cover, and every one now has a verified win. This is why the guide holds 357 lines instead of one per match.

**Engines can mislead.** A forced checkmate has to work against every legal defense, but an engine’s mate score, or a mate found after one plausible reply, is only a lead. In ten late chances we tested against Yujiro, a shorter mate appeared after some of the computer’s replies, and the original computer chose a defense that avoided it every time. Copying a winning opening can fail the same way. In one control test against Eisuke, a rigid copy lost once he diverged.

**Raw difficulty.** Houo searches up to six half-moves deep, and some of his turns hit our test program’s safety limit, which caps how many instructions it will emulate each time it calls into the game’s code. One computer turn can span several such calls. We kept the default of 40 billion per call and added an opt-in limit of 120 billion for those cases. With it, the original and optimized versions of the program agreed on the Houo reply that had previously hit the cap.

**Challenge 4.** Both sides start without a rook or bishop, and captured pieces leave the game, so nobody can drop anything. Every tool we used had to follow that rule.

**Fair comparisons.** Engine limits measured in time, depth or nodes (positions examined) are not interchangeable. We held the budget equal wherever we could, and otherwise compared route length and reported time separately. At the longest-route stage we also found that giving engines 3 seconds per move instead of 1.2 changed their first choice in 38 of 76 screens.

**Dead ends.** Many things did not work. In Challenge 10, 26 engine trials, some from move one and some from later positions, did not win within a 19-move cutoff. We also let custom Kenzan-style attack, defense and neutral profiles choose Kiryu’s moves while the opponent kept its original settings, and all six trials hit the same cutoff. A live “predict the reply” hint experiment for Houo added 21.5 to 39.9 seconds in its first test without changing the hints. A larger test changed two hints, but neither improvement held up on recheck, so the guide keeps ordinary hints.

## What we found

Of the 76 combinations, 47 can be won in 15 Kiryu moves or fewer, 24 take 16 to 19, and two take exactly 20. Three take longer: Challenge 9 at 25, Seio with Kiryu first at 22, and the Final Challenge at 21. A few routes show what searching bought us:

- **Challenge 4, computer first:** from 90 moves down to 14. Reworking the attack let Kiryu’s king and silver support the gold that sealed the escape squares.
- **Challenge 10:** from a 50-move recorded win down to 20. Kiryu starts with only a king, nine pawns and two knights in hand, and reordering the early moves drew the computer’s knight into a raid. That let Kiryu capture its bishop and bring a promoted pawn back at the right moment.
- **Houo, Kiryu first:** from 37 moves down to 17.
- **Kantaro, computer first:** as few as 4 moves, because after certain openings he resigns early.

## What these routes do and do not prove

These are the shortest wins we found under the conditions we tested, not proven minimums. A different search might beat them. Our native search comparisons used one pinned copy of the game’s code with fixed seeds and simulated clocks, and a retail console could schedule the opponent’s search differently. If the game answers with a reply the guide does not list, follow the reply you actually see, and enter it with the guide’s “Different CPU reply” option.

The guide holds 357 completed wins: 201 checkmates and 156 computer resignations. Of the 328 found by search, 237 have the paired verification described above, and the other 91 rest on earlier native logs. The remaining 29 are 20 continuations where we checked legality and checkmate with the rules checker, and nine recorded games replayed as fixed moves.
