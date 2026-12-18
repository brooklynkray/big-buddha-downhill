#!/usr/bin/env bash
# Build the game and publish dist/ to the gh-pages branch (GitHub Pages serves it).
set -euo pipefail
cd "$(dirname "$0")/.."
# raise the on-screen version (V<n>) by one and record it, so players can tell they have this publish
release=$(( $(cat RELEASE) + 1 ))
echo "$release" > RELEASE
git add RELEASE
git commit -qm "Release V$release" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
npm run build
src_rev=$(git rev-parse --short HEAD)
tmp=$(mktemp -d)
trap 'git worktree remove --force "$tmp" 2>/dev/null || true; rm -rf "$tmp"' EXIT
if git ls-remote --exit-code --heads origin gh-pages >/dev/null 2>&1; then
  git fetch -q origin gh-pages
  git worktree add -q "$tmp" origin/gh-pages --detach
else
  git worktree add -q --detach "$tmp"
  (cd "$tmp" && git checkout -q --orphan gh-pages-new && git rm -rfq . >/dev/null)
fi
find "$tmp" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -r dist/. "$tmp"/
touch "$tmp/.nojekyll"   # serve files as they are, no Jekyll processing
cd "$tmp"
git add -A
git commit -qm "Deploy $src_rev" || { echo "Nothing changed"; exit 0; }
git push -q origin HEAD:refs/heads/gh-pages
echo "Deployed V$release ($src_rev) to gh-pages"
