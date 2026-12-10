#!/bin/sh
# Rebuilds compiler.js and compiler.wasm from the Compiler_C-- repository.
# Needs git and Emscripten (em++ on your PATH). Run from anywhere: sh build.sh
set -e
here=$(cd "$(dirname "$0")" && pwd)
tmp=$(mktemp -d)
git clone --quiet --depth 1 https://github.com/BaberSilver/Compiler_C--.git "$tmp/src"
cd "$tmp/src"
em++ 23L0908_Interpreter.cpp -O2 -fwasm-exceptions \
  --embed-file ProductionRules.txt@/ProductionRules.txt \
  -sMODULARIZE -sEXPORT_NAME=createCompiler -sENVIRONMENT=web,worker,node \
  -sINVOKE_RUN=0 -sEXIT_RUNTIME=1 -sEXPORTED_RUNTIME_METHODS=FS,callMain \
  -sALLOW_MEMORY_GROWTH -sSTACK_SIZE=1048576 \
  -o "$here/compiler.js"
rm -rf "$tmp"
echo "Built $here/compiler.js and compiler.wasm"
