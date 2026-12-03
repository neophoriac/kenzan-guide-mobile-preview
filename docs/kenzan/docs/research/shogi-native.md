# Original Kenzan ranked CPU

The [native CPU client](../../src/shogi-game/native/client.mjs) loads the original evaluator for challenges and named ranked opponents in Free play. Challenge starts carry the original board, pieces in hand, supported first sides, and search profile. Challenge 4 passes the rule that removes captures to the same worker for both move search and move checks.
The generated script exposes `createNativeShogiEngine` on its own script
element. The engine returns a USI move or `null` for native resignation.
Errors and cancellations reject the request.

One worker owns each active practice game's original evaluator and board
state. The guide supplies the starting side, native opponent profile, current
SFEN and legal move history. The worker replays new moves, checks its resulting
SFEN against the guide, and checks the returned move against the native legal
list. Rewinding or replacing a worker rebuilds the position and restores the
last remembered native random draw state on the accepted branch. A rebuilt
worker starts with fresh evaluator caches. The client can cancel a calculation
by terminating the worker, including during an expensive search.

## Selectable Kenzan CPU

The [selectable engine adapter](../../src/shogi-game/kenzan-engine.mjs) uses the
same evaluator for free-play replies and hints for either side. It takes the
starting position and move history so the search retains the game's move and
repetition context. The worker can initialize the standard board or a custom
board from move one, including Challenge 4's rule that captured pieces stay
out of hand. It checks the reconstructed position before searching.

The settings use the ranges represented in the game's ranked profiles. Both
selection modes default to Seio’s profile 1, depth 6, evaluation variant 0,
and move variety 0. Move variety controls how often Kenzan enables a move-ordering
flag. Increasing it can change which move the engine picks on the same board.
Named opponents continue to use their own profiles and resignation rules.

The selectable build passed 19 position checks across both starting sides, all
challenge starts, and a capture in Challenge 4. An exact trace comparison
against the previous ranked build matched all 544 search slices across the
ten ranked fixtures.

## Repetition in named ranked practice

In Free play against a named Kenzan opponent, the worker now checks the player’s
unpromoted placement before offering a promotion choice. It runs the original
validation and repetition checks on a copied board, then restores the history
slots used by the preview. If the preview is rejected, the guide keeps the same
position and asks for another move. The CPU checks its existing board after
search and before committing a reply. A fourth occurrence created by a CPU
move leaves play open. A promoted repeat that Kiryu was allowed to commit
takes the CPU concession path on the next reply. Ranked practice also stops
at the retail move limit after Kiryu’s turn.

Earlier named-opponent saves can replay the moves they already accepted and
resume under these rules. The general CPU and recorded routes use the guide’s
usual fourfold and perpetual-check rules. Live RPCS3 checks and original
controller replays were used to verify these rules.

## Thinking progress

The worker reads the original evaluator’s candidate cursor and count after
each active slice. It uses the retail `GetThinkStep` calculation, including
the preliminary 10% phase, and reports only changes in the displayed value.
Each update also carries the active depth and the original root move records
when available. **Show engine search details** displays the current candidate
and best first move reported so far. The setting defaults to off. Deeper passes
can reset the percentage.
The bar can stop below 100% when the engine finishes between updates.
The observer leaves the search, clock and move history alone. A paired
comparison of the previous and current payloads matched every recorded search
slice and result across ten positions.

## Local build and verification

The authoring workspace provides a build script that checks both native input
hashes in source and uses the official
[WASI SDK 27 toolchain](https://github.com/WebAssembly/wasi-sdk/releases/tag/wasi-sdk-27).
It compiles the previous offline interpreter with a browser ABI, using the
same original evaluator, opponent settings, resignation rules, and board
update routine. The clock advances one tick per eight guest timer reads, the
schedule used by the verified CPU-first run against Houo. The real console can
reach a different line when its search timing or random draws differ.

The Wasm build stores the interpreter's private registers and temporary values
in eight-byte little-endian lanes. The generator checks the alignment of every
scalar access and preserves the overlap between partial and full registers.
The current default build applies the reviewed trial-move, king-check,
move-ordering, threat scan, exchange, and dispatch ports after generating this base.
Game RAM and the instruction image keep their original byte order. Local trace
comparisons checked the exact move, score, RNG, board, instruction count and
1,003 slice records across twelve positions. The current build also matched
834 retail trace rows against the mechanically compiled PowerPC reference in
WebKit.

The latest change updates only the directions a piece attacks after a trial
move. It used 2.25% less search time by the paired median across those twelve
positions. Three Windows WebKit cases measured reductions of 0.93–5.89%.

The runtime package is an on-demand classic script containing gzip-packed
WebAssembly and the p-code image. It works with the guide's disk-backed and
served pages. The build toolchain, native logs and intermediate executable
files are local research inputs.

| Input | SHA-256 |
| --- | --- |
| Native instruction image | `2bb4fea58f253042821ff9b8eab0819b5f635927d1d82cd1beb25f30200e411b` |
| Divisor-eight source interpreter | `2d98e4efa0c0f7115ebfcc37c9be5fef19560b0a152fb788c1cceebe445b31e0` |
| WASI SDK 27 Windows x64 archive | `4a576c13125c91996d8cc3b70b7ea0612c2044598d2795c9be100d15f874adf6` |
| Previous WASM | `f2d87e948ac66b94db1a2dba7794d836f64496ab5fe214709e6ae09b17ac8f41` |
| Optimized WASM | `6b79883322a8fded666a4bf2af384f79deff16991694f8dae474bc71a14ac595` |
| WASM with the retail progress meter | `17e0d7f38bc45ba61ebda4a5ba479505af4c150388a51c98534486a4c7690344` |
| WASM with the ranked repetition checks | `77f71f94f2c03fe4a7aa48b5123365157214f2bc8452f5d44df339d0d4d9dd12` |
| WASM with live root search details | `d8588d8b0501fd3d2674ca66b6e35a068f10f4d76a34a7af87198cba7a1bafb1` |
| WASM with faster trial-move apply and undo | `4f541988f105e4154cc8c883f52338fa196434a025843ed70a2da85bcdcdbf0a` |
| WASM with faster attack checks and candidate scoring | `2b4f2521972fb6a6a7f1a9716f844725f22d19b5ae9e2acf91a0321077cee633` |
| WASM with faster king-safety scans during move generation and validation | `9ad536fc5379b59bea2b61eaa1dadcd73df24b098750f23f1a473c4799ce8848` |
| WASM with direct advancement through empty exchange directions | `f9bcc6f4c92eea599dfbea2628483db272cc6d01e7449ae8fb870bbe5cfb33c3` |
| WASM with quiet threat scans, combined placement scores, and direct first recaptures | `7467c863480f27b61f0128ab3ad2bbe425ebb64f5206975511131aeaef4eb2f7` |
| WASM with inlined dispatch, direct undefended-exchange returns, and sparse trial-move rays | `4eb1e2a9ba08284901d6161fabd6afb53937f563d65ab74fbc0b0eeaff69194d` |
| WASM with combined undo hash updates and direct cleanup for non-sliding captures | `c8d1585c840c0500c22b72b021fabd0318bc16fa126f4c87b6adfafecf18a60e` |
| WASM with sparse attack updates for arriving pieces | `153812b453b13aa57ac58263dfe5d08a5e3a64e671388bc88464ed77ae24d8cc` |

The local verification covers Nukesaku's opening, successive moves, rewind and
both first sides. It also compares Houo's first reply at original depth six.
Two warm runs with each stripped Wasm build averaged 19.27 seconds with the
previous build and 12.66 seconds with the optimized build for the same Houo
opening and random seed. These are local Node timings.

An isolated Chrome smoke test also opened a local `file://` fixture, loaded the
packed worker assets, matched the native replies, cancelled a pending
calculation, and recovered the earlier position through Undo.
