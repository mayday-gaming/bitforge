#!/bin/sh
# Rebuilds index.html from the sources in src/
cd "$(dirname "$0")"
cat src/p0.html src/p1.js src/p2.js src/p3.js src/p4.js src/p5.js > index.html
