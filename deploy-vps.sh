#!/usr/bin/env bash
set -euo pipefail

# Deploy the committed public site as static files. Override VPS_HOST if needed.
repo_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$repo_dir"

if test -n "$(git status --porcelain)"; then
  echo 'Commit local changes before deploying.' >&2
  exit 1
fi

vps_host="${VPS_HOST:-vps1451411}"
vps_app="${VPS_APP:-/var/www/apps/fos-agri-temp}"
release="$(date -u +%Y%m%d-%H%M%S)-$(git rev-parse --short HEAD)"
archive="$(mktemp "${TMPDIR:-/tmp}/fos-agri-${release}.XXXXXX")"
trap 'rm -f "$archive"' EXIT

echo "Building commit $(git rev-parse --short HEAD) for $vps_host"
npm ci
# La démonstration « mon espace » n'est pas publiée sur le VPS.
VITE_MEMBER_DEMO=off BASE_PATH=/ npm run build
test -f dist/index.html
test -f dist/contact/index.html
tar -cf "$archive" -C dist .

scp -o BatchMode=yes "$archive" "$vps_host:/tmp/fos-agri-$release.tar"
ssh -o BatchMode=yes "$vps_host" "set -eu; app='$vps_app'; release='$release'; mkdir -p \"\$app/releases/\$release\"; tar -xf \"/tmp/fos-agri-\$release.tar\" -C \"\$app/releases/\$release\"; test -f \"\$app/releases/\$release/index.html\"; ln -sfn \"\$app/releases/\$release\" \"\$app/current\"; rm -f \"/tmp/fos-agri-\$release.tar\"; readlink -f \"\$app/current\""

echo "Published release $release"
