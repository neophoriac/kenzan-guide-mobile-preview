# Lishogi’s YaneuraOu browser engine

The guide’s local test uses Lishogi’s published YaneuraOu K-P WebAssembly module with its original JavaScript loader. The module identifies itself as `YaneuraOu NNUE KP256 7.63 32WASM TOURNAMENT` and loads the embedded evaluator. It accepts USI commands. The guide’s adapter sends positions and move histories to the module locally.

## Binary identity

Both files match the vendored assets in Lishogi commit `ed88d41fe4f854170e8d31cf5bd0692de6194380`. Lishogi last changed those two blobs in commit `e4ce153bd5017e87c2d44de33cb8f196afdf16f8`, recording Emscripten 4.0.21 and fewer preallocated workers. The JavaScript serves as its own pthread entry point. [Vendor files](https://github.com/WandererXII/lishogi/tree/ed88d41fe4f854170e8d31cf5bd0692de6194380/ui/%40build/vendor/assets/yaneuraou.k-p/lib) · [Vendor update](https://github.com/WandererXII/lishogi/commit/e4ce153bd5017e87c2d44de33cb8f196afdf16f8)

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| `yaneuraou.k-p.js` | 39,177 | `2030233c5bb39cb08a1621b7f06eb829f7a85b3ccdab130c0892da130df7aa16` |
| `yaneuraou.k-p.wasm` | 1,448,288 | `459acffbe655b4328ee51f1000341d9184b65bb9b78ee91030425f6df34fd9d9` |

## License and source

The bundled engine is based on the GPLv3 YaneuraOu project by yaneurao and contributors. The corresponding K-P build recipe embeds the Suisho Petite weights from November 2021, which Tayayan released under GPLv3. The license text is included in [COPYING.txt](COPYING.txt). [Engine source base](https://github.com/yaneurao/YaneuraOu/tree/d49b90b23ff70ac93f7031d40170ff9eb50f8313) · [Weight notice and archives](https://github.com/mizar/YaneuraOu/releases/tag/resource)

The maintainer described a local build from an older engine commit. The first vendor update recorded `d49b90b` and the final one recorded `d49b90b2A`. Both point to upstream `d49b90b23ff70ac93f7031d40170ff9eb50f8313`. At that revision the `k-p` recipe extracts the published Suisho Petite archive into the embedded evaluator source. It builds the `tournament` target with `COMPILER=em++`, `TARGET_CPU=WASM`, `YANEURAOU_EDITION=YANEURAOU_ENGINE_NNUE_KP256`, `EM_EXPORT_NAME=YaneuraOu_K_P`, `EVAL_EMBEDDING=ON`, `EM_INITIAL_MEMORY_SIZE=92274688` and the `FV_SCALE=24` option override. [Maintainer’s comment](https://github.com/WandererXII/lishogi/issues/970#issuecomment-3652671995) · [First vendor update with revision](https://github.com/WandererXII/lishogi/commit/daa61c2cef704ec1c6c489a7cbc6bd7cf269ecf7) · [Upstream recipe](https://github.com/yaneurao/YaneuraOu/blob/d49b90b23ff70ac93f7031d40170ff9eb50f8313/script/wasm_build.js#L17-L23) · [Upstream Makefile](https://github.com/yaneurao/YaneuraOu/blob/d49b90b23ff70ac93f7031d40170ff9eb50f8313/source/Makefile#L182-L199)

An independent check decoded the released C++ initializer and compared all 893,917 bytes with the actual Wasm linear memory. The full sequence matched at offset 15,888 and has SHA-256 `39a295d3f160410493b2ca33c13e7c8113358b528956f7a4312cd3fa2cd62038`. The upstream gzip has SHA-256 `4fde15d0d7c6a8ecb86151f47938ed013a3a60fefb9775ef14c5a10dbdf0e08d`. The Wasm’s `compiler` command reports Clang 22.0.0git revision `60513b8d6ebacde46e8fbe4faf1319ac87e990e3`. That revision matches the official Emscripten 4.0.21 release manifest. [Compiler dependencies](https://chromium.googlesource.com/emscripten-releases/+/d70a5da89b3e673bf6a482724478fc17e81e575e/DEPS.tagged-release)

The vendored build starts a pthread pool of `(navigator.hardwareConcurrency || 4) - 1`. The pinned upstream Makefile uses 32. The older packaging script also expects a separate worker script, while the vendored Emscripten 4.0.21 build spawns workers from its main script. These identify changes needed to investigate when reconstructing the vendor build. The vendor update contains compiled output and does not provide its complete build patch. The maintainer’s public `wasm-version-lock` branch instead targets Emscripten 3.1.43 on a different engine revision. This provenance record does not establish a reproducible build or a complete corresponding-source offer for these blobs. [Maintainer’s fork](https://github.com/WandererXII/YaneuraOu/commit/a4340e13a0756cf9c872a608a91b13dd8b2cd106)

Before public distribution, confirm the exact corresponding source for this build or replace it with a build from a recorded source tree and re-run the checks. Keep the source for the chosen build and its evaluation, build scripts, options, patches, and license notices available alongside the downloadable engine. GPLv3 section 6(d) describes the equivalent source access requirement for a network distribution. [GPLv3](https://www.gnu.org/licenses/gpl-3.0.html)

A replacement can pin the engine source, evaluator, patches and SDK, then compare the JavaScript and Wasm hashes from two clean builds. An independently maintained single-threaded Suisho Petite port already publishes its source tree, patch and build command. Its source base differs from Lishogi’s, so a matching hash across clean builds of that port would establish reproducibility for the replacement. [Single-threaded Suisho Petite build recipe](https://github.com/NuthanNumarsh/yaneuraou-wasm-singlethread/blob/540483b9f379f90e7bd810cc8409b0be8d56e736/README-wasm-singlethread.md)

## Browser requirements

Run the threaded engine in a secure, cross-origin-isolated context with `SharedArrayBuffer` and WebAssembly SIMD support. Load the JavaScript as a same-origin classic script so its pthreads can load the same URL. Serve the adjacent Wasm file and allow Wasm in the page’s content security policy. The guide can use its original lightweight engine when the threaded build is unavailable. The browser’s reported WebAssembly heap size describes linear memory capacity, not overall device memory usage. [Emscripten pthread support](https://emscripten.org/docs/porting/pthreads.html)
