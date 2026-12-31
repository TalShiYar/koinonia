#!/bin/sh
# a pasta de trabalho da bancada: a set.mm do commit usado em 31/12/2026 e o verificador independente metamath-knife
mkdir -p dados mut
curl -sSfL -o dados/set.mm https://raw.githubusercontent.com/metamath/set.mm/62ea0aa21811/set.mm || curl -sSfL -o dados/set.mm https://raw.githubusercontent.com/metamath/set.mm/develop/set.mm
sha256sum dados/set.mm | cut -c1-16   # 36f7e40d61227f1a no commit 62ea0aa21811
cargo install --git https://github.com/metamath/metamath-knife --root "$PWD/knife"
