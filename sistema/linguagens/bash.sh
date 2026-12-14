#!/usr/bin/env bash
# K-ALMA em Bash — pontos = sono + água + movimento
pontuarrotina() { echo $(( $1 + $2 )); }
echo "K-ALMA: $(pontuarrotina 2 3)"
