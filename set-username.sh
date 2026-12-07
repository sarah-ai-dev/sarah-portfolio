#!/usr/bin/env bash
# Replaces the GITHUB_USERNAME placeholder with your real GitHub username
# in both repositories (README, project pages, banner, site data).
#
# Usage:   ./set-username.sh your-github-username
# Needs:   macOS, Linux, or Git Bash on Windows.
set -euo pipefail

if [ "$#" -ne 1 ]; then
  echo "Usage: ./set-username.sh YOUR_GITHUB_USERNAME" >&2
  exit 1
fi

NAME="$1"

# GitHub usernames: letters, digits and single hyphens, up to 39 characters.
if ! [[ "$NAME" =~ ^[A-Za-z0-9]([A-Za-z0-9-]{0,37}[A-Za-z0-9])?$ ]]; then
  echo "That does not look like a valid GitHub username: $NAME" >&2
  exit 1
fi

cd "$(dirname "$0")"

# script.js is excluded on purpose: it contains no placeholder to replace.
find 1-profile-repo 2-sarah-portfolio -type f \
  \( -name "*.md" -o -name "*.html" -o -name "*.svg" -o -name "portfolio-data.js" \) \
  -exec sed -i.bak "s/GITHUB_USERNAME/${NAME}/g" {} +

find 1-profile-repo 2-sarah-portfolio -name "*.bak" -type f -delete

LEFT=$( (grep -rl "GITHUB_USERNAME" 1-profile-repo 2-sarah-portfolio 2>/dev/null || true) | wc -l | tr -d ' ')
echo "Done. Username set to: ${NAME}"
echo "Files still containing the placeholder: ${LEFT} (expected 0)"
