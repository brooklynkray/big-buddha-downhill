#!/bin/bash
# Sculpt everything, a few models at a time side by side, then pack. Names as arguments rebuild only those.
cd "$(dirname "$0")/../.." || exit 1
names=("$@"); [ ${#names[@]} -eq 0 ] && names=(rider "ponytail frame" fork "p_shorts p_hat" "p_pack p_trousers" "p_skirt p_long p_monk" "elephant rabbit dog coconut" "tiger atv" car hatch pickup van tuk "scooter scooter_rider scooter_bare" buddha)
printf '%s\n' "${names[@]}" | PACK=0 xargs -P 6 -I{} sh -c 'node --no-warnings tools/sculpt/build.ts {}' && node --no-warnings tools/sculpt/build.ts none
