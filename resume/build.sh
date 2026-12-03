#!/bin/sh
# Regenerates the résumé PDF from resume.html. Run from anywhere.
# Usage: resume/build.sh [output.pdf]   (default: public/documents/Syed_Uzaif_Resume.pdf)
set -e
here="$(cd "$(dirname "$0")" && pwd)"
out="${1:-$here/../public/documents/Syed_Uzaif_Resume.pdf}"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --disable-gpu --no-pdf-header-footer \
  --virtual-time-budget=8000 \
  --print-to-pdf="$out" "file://$here/resume.html"
echo "Wrote $out"
