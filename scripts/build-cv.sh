#!/usr/bin/env bash
# Builds the CV from cv/latex/cv.tex into public/Nguyen_Tam_Duc_CV.pdf (the only PDF; Vercel serves it at /Nguyen_Tam_Duc_CV.pdf).
# Needs pdflatex (TeX Live). Fails if the CV is not exactly one page or LaTeX reports overfull boxes.
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
out="$root/public/Nguyen_Tam_Duc_CV.pdf"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

cp "$root/cv/latex/cv.tex" "$tmp/"
# Fixed date in the PDF metadata so a rebuild of unchanged source gives the same file.
export SOURCE_DATE_EPOCH="$(git -C "$root" log -1 --format=%ct -- cv/latex/cv.tex 2>/dev/null || echo 0)"
export FORCE_SOURCE_DATE=1
(cd "$tmp" && for _ in 1 2; do pdflatex -interaction=nonstopmode -halt-on-error cv.tex >/dev/null; done) \
  || { tail -30 "$tmp/cv.log"; exit 1; }

pages="$(pdfinfo "$tmp/cv.pdf" | awk '/^Pages:/ {print $2}')"
[ "$pages" = 1 ] || { echo "CV is $pages pages, must be 1" >&2; exit 1; }
if grep -q "Overfull" "$tmp/cv.log"; then grep "Overfull" "$tmp/cv.log" >&2; exit 1; fi

cp "$tmp/cv.pdf" "$out"
echo "Wrote $out (1 page)"
