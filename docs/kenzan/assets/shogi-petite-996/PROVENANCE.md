# YaneuraOu 9.96git with Suisho Petite

The guide runs YaneuraOu's KP256 search and the November 2021 Suisho Petite evaluator in a dedicated Web Worker. The build uses standard WebAssembly SIMD with one search thread. The engine source and evaluator are available under GPLv3. [License](COPYING.txt) · [Exact port source snapshot](https://github.com/NuthanNumarsh/yaneuraou-wasm-singlethread/archive/ed791a9af1c7402703e6a8090326b09ec5dacedc.tar.gz) · [Evaluator source archive](https://github.com/mizar/YaneuraOu/releases/download/resource/suishopetite_20211123.k_p.nnue.cpp.gz)

The source commit is `ed791a9af1c7402703e6a8090326b09ec5dacedc`, tree `24d53a8af2fb956c1b66284f4b53a075fb2571a8`. The build uses the unmodified source snapshot with the evaluator added at `source/eval/nnue/embedded_nnue.cpp`. The evaluator source archive SHA-256 is `4fde15d0d7c6a8ecb86151f47938ed013a3a60fefb9775ef14c5a10dbdf0e08d`. [Pinned Emscripten SDK](https://github.com/emscripten-core/emsdk/tree/d9c66fa2c2cd78daeb672967b2ef12bf18adf842)

With Emscripten 3.1.43 active on Linux, put the evaluator archive at the root of the extracted source tree and run the following.

```bash
gzip -cd suishopetite_20211123.k_p.nnue.cpp.gz > source/eval/nnue/embedded_nnue.cpp
mkdir -p build
export LC_ALL=C TZ=UTC PYTHONHASHSEED=0 SOURCE_DATE_EPOCH=1795234812
cd source
make -j8 tournament COMPILER=em++ TARGET_CPU=WASM PYTHON=python3 \
  YANEURAOU_EDITION=YANEURAOU_ENGINE_NNUE_KP256 \
  TARGET=../build/yaneuraou.k-p.js EM_EXPORT_NAME=YaneuraOu_K_P \
  EVAL_EMBEDDING=ON EM_INITIAL_MEMORY_SIZE=92274688 WASM_SINGLE_THREAD=ON
```

| Asset | SHA-256 |
| --- | --- |
| JavaScript | `c7f490e8b73395445c83a57c8d4f8aaa3c045dc86e70d8335f3d40b88e4f424e` |
| Wasm | `6d6035abe08f06bca763b8ea14b6080ce787b06fa9a681fa379d9513849996f1` |

The guide's [worker source](../../src/shogi-game/petite-worker.js) loads these assets and sets the search hash to 16 MiB and evaluation scale to 24.
