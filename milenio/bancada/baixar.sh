#!/bin/sh
# Baixa o espelho da base de Cremona (curvas elípticas sobre Q, condutor < 500 000; a mesma fonte das curvas do LMFDB).
# 50 MB. NÃO vai para o repositório (está no .gitignore desta pasta).
set -e
cd "$(dirname "$0")"
[ -f curves.parquet ] || curl -fL -o curves.parquet https://huggingface.co/datasets/scidata-hub/cremona-ecdb/resolve/main/curves/train-00000-of-00001.parquet
python3 -c "import pyarrow.parquet as pq; t = pq.read_table('curves.parquet'); print(t.num_rows, 'curvas')"
