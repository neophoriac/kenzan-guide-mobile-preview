# Shogi browser engines

Shogi settings store separate engine choices for the General CPU and suggestions. For standard shogi, Automatic tries Lishogi’s YaneuraOu 7.63 + Suisho Petite when the browser supports shared memory, then single-threaded YaneuraOu 9.96git + Suisho Petite, then Fairy-Stockfish 061126 LB with its classical evaluator. Automatic suggestions for Challenge 4 use Fairy-Stockfish’s `kenzan-four` rules, which remove captured pieces from play. An explicit engine choice tries that engine first, then uses the compatible automatic fallbacks. Selecting Built-in search uses JavaScript directly. The label at the top of the board identifies the current engine and evaluator or the recorded route. Free play uses the original Kenzan presets for challenges and named ranked opponents. [Portable build and source](../../assets/shogi-petite-996/PROVENANCE.md)

The USI suggestion engines search at full strength. Lower free-play difficulty levels cap the search depth for single-threaded YaneuraOu and Fairy-Stockfish. The USI WebAssembly engines receive the full move history and a three-second search limit. The JavaScript fallback also uses the history to score fourfold repetition and perpetual check. All engine moves pass the guide’s rules before reaching the board. Restart, match changes and closing the board release the previous resources. Undo cancels pending searches. [Pinned Fairy-Stockfish browser source](https://github.com/VibesDIY/fairy-stockfish-single/tree/2090da95d08bc8c48e16114616e1b2a83a9570e4)

## Lesserpyon v3

Choose **Lesserpyon v3 (Kenzan CPU relative)** under **General CPU** or **Move suggestions** in Shogi settings. The single-threaded WebAssembly engine runs in a worker on a guide served over HTTP or HTTPS. General CPU difficulty maps to search depths 1–5. Suggestions use depth 5. The guide sends the starting position and move history, then verifies each returned move against the board rules.

Yasuhiro Ike's 2007 public release is the closest public reference we compared for Kenzan’s overall search. The guide runs Lesserpyon with its own evaluator. Kenzan’s named opponents use the game’s CPU, including the game’s per-opponent profiles. Automatic engine selection and Challenge 4’s no-drop suggestions use their existing engine choices. [Original archive](https://www.computer-shogi.org/library/archive/lesserpyon/lesserpyon3.zip)

The archive contains no opening book. The browser build uses search from the first move. Ike’s terms permit noncommercial binary distribution, subject to the conditions in the original notice. [Source provenance and build](../../assets/shogi-engines/lesserpyon-v3/PROVENANCE.md) · [Original Japanese notice](../../assets/shogi-engines/lesserpyon-v3/LICENSE.ja.txt)

## Hints in Kenzan Free Play and CPU tuning

Turn on **Hints in Kenzan Free Play** in Shogi settings to show **Suggest a move** in challenges and ranked matches played in Free play. **Different CPU reply** opens Mirror from a recorded route, where suggestions are available on Kiryu's turn.

Choose **Kenzan CPU** for the General CPU or move suggestions to use the installed game's evaluator. Both default to Seio’s search settings, including depth 6. **Difficulty level** uses native depths 1–6 with a fixed playing profile, attack variant, and variety. **Fine tune** lets you change all four and saves those choices separately. **Attack variant** changes how the engine scores attacks and exchanges. **Variety** controls how often the native random scoring flag is used. Higher depth can take longer. The guide replays the full move history and checks the result against its Shogi rules before using it.

## Serve and test

To use Lishogi’s engine, serve the guide over HTTPS or localhost. A server that can set headers should send `Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Embedder-Policy: require-corp` for the guide, and `Cross-Origin-Embedder-Policy: require-corp` for the engine worker script. Its JavaScript and Wasm stay together under [the Lishogi asset directory](../../assets/shogi-lishogi/). Single-threaded YaneuraOu and Fairy-Stockfish also work on plain LAN HTTP. Opening the guide directly from disk loads a bundled Fairy-Stockfish worker on demand.

The GitHub Pages staging build includes a service worker that supplies these headers in a static hosting environment. On the first visit it may reload the guide once before it mounts. The setup preserves the URL and leaves standalone map navigations alone. A slow or blocked registration lets the guide start without isolation. Add `?shogi-isolation=off` to test the guide without service-worker isolation. A plain LAN HTTP address on a separate phone lacks the secure context that threaded WebAssembly needs. Use a trusted HTTPS host for that check. [Cross-origin isolation](https://web.dev/articles/coop-coep) · [Secure contexts](https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts)

To check a staging build locally, serve its directory with `python -m http.server 8026 --bind 127.0.0.1` and open the guide at localhost. Start Free play with General CPU and move a piece. Turn on Allow undo in Shogi settings to check that the move can be undone. Select a named opponent to test ranked practice. In Challenge routes, choose a different CPU reply to enter Mirror game, then request a suggestion. Repeat with `?shogi-isolation=off` to check Automatic with single-threaded YaneuraOu.

The mobile configuration uses one search thread for coarse-pointer devices. The vendor heap measured 216.625 MiB with one thread and 374.4375 MiB with two in the Windows WebKit test. These are WebAssembly linear memory capacities. Initial browser tests used Playwright’s iPhone preset on Windows. A physical iPhone can establish Safari’s load time and memory behavior. [Playwright WebKit](https://playwright.dev/docs/browsers#webkit)

Open the hosted guide with `?shogi-engine=petite&shogi-isolation=off#shogi-game` to test 9.96git with Automatic selected. You can also choose **YaneuraOu 9.96git + Suisho Petite** for either engine in Settings. To test a no-drop suggestion, choose **Challenge 4** with **CPU** first, wait for the recorded opener, then use **Different CPU reply** to enter `3c → 3d` and request a suggestion.

See [the vendor provenance](../../assets/shogi-lishogi/PROVENANCE.md) for the exact build, license and remaining work to verify the corresponding source for public redistribution.
