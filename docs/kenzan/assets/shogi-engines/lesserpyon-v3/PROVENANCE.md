# Lesserpyon v3

Lesserpyon v3 is a shogi engine by Yasuhiro Ike. This build uses the [public source archive from the Computer Shogi Association](https://www.computer-shogi.org/library/archive/lesserpyon/lesserpyon3.zip), SHA-256 `06f42dab980d4d924afece94b55f6288db77a38ee84de6e6fc0e888d8504bdf7`. The supplied [Japanese readme and license](LICENSE.ja.txt) is included in full, converted from CP932 to UTF-8. Its terms cover noncommercial use and redistribution.

This is the public engine compiled to WebAssembly for standard shogi. It uses Lesserpyon’s own material and formation scoring, position history, and search. Kenzan ranked practice uses the separate Kenzan CPU. The public source archive omits the public.bin opening book, so this build searches every position. It also omits the original console and network interface.

## Port

- A worker can use the reactor directly. It exports `_initialize`, linear memory, a 64 KiB input buffer, and functions to set a position, search, and read the result. It needs no WASI imports, shared memory, or isolation headers.
- The adapter accepts `position startpos [moves ...]`, `position sfen <sfen> [moves ...]`, or bare SFEN. It validates the starting board and replays supplied USI moves to build the engine’s position history. A standalone SFEN supplies a board without earlier moves. The adapter limits inputs to 900 played half-moves to leave room in the engine’s 1,000-entry history arrays.
- The search accepts maximum depths 1 through 5. Depth 5 is the console engine’s default. The original search runs each depth to completion. The host can cancel by stopping its worker.
- Each request starts with empty search and mate tables. The console keeps its ordinary search table between turns in the same process, so a warm console match can order its candidates differently. Positions reached through the same complete move list still have their original repetition history.
- The port defines the Windows C runtime’s default hash seed sequence and the Windows ordering of moves with equal scores. The original source supports GCC, Borland C++ and Visual C++ 6.0 or later. This build targets the Windows CRT behavior, which `rand` and `qsort` can vary across platforms. The port also pads arrays for existing edge and knight offsets and initializes attack maps before reading them. The bookless search algorithm and evaluation tables come from the source archive.

## Build

The build uses WASI SDK 27 with optimization level 2. A second build from the same archive produced the same binary checksum.

Wasm SHA-256 `4a6d08be8e6618618e809dd758251ad24f7a0cb798666d04620c304263fd6db8`.

WebAssembly and a native Windows reference built with Visual Studio 2022 matched all 40 results at depths 1 through 5. The reference uses the original `qsort` call. The fixtures cover both sides, a capture and promotion, a drop, tied candidate scores, a repeated position, checkmate, and invalid input.
