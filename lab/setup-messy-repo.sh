#!/usr/bin/env bash
# Creates lab/messy-app — a small repo with divergent history for rebase + conflict practice.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")" && pwd)"
APP="$ROOT/messy-app"

if [[ -d "$APP" ]]; then
  echo "Removing existing $APP"
  rm -rf "$APP"
fi
rm -rf "$ROOT/messy-app-hotfix" 2>/dev/null || true

mkdir -p "$APP/src"
cd "$APP"

git init -b main >/dev/null
git config user.name "Workshop Bot"
git config user.email "workshop@example.com"

cat > README.md <<'EOF'
# Messy App

Tiny demo app for the Git workshop lab.
EOF

cat > src/welcome.js <<'EOF'
export function welcome(name) {
  return `Hello, ${name}!`;
}
EOF

cat > src/app.js <<'EOF'
import { welcome } from "./welcome.js";

console.log(welcome("world"));
EOF

git add .
git commit -m "chore: initial commit" >/dev/null

echo "" >> README.md
echo "Status: experimental" >> README.md
git add README.md
git commit -m "docs: mark status experimental" >/dev/null

# Feature branch diverges here
git switch -c feature/welcome >/dev/null 2>&1

cat > src/welcome.js <<'EOF'
export function welcome(name) {
  const who = name?.trim() || "friend";
  return `Hey, ${who}! Welcome aboard.`;
}
EOF

git add src/welcome.js
git commit -m "feat: friendlier welcome message" >/dev/null

echo "" >> README.md
echo "## Feature notes" >> README.md
echo "Working on a warmer greeting." >> README.md
git add README.md
git commit -m "docs: feature notes for welcome" >/dev/null

git switch main >/dev/null 2>&1

# Main moves forward and conflicts with feature on the same lines
cat > src/welcome.js <<'EOF'
export function welcome(name) {
  return `Hello, ${name || "guest"}!`;
}
EOF

git add src/welcome.js
git commit -m "fix: default name when missing" >/dev/null

# Typo on main — hotfix/typo branch for worktree stretch
cat > src/app.js <<'EOF'
import { welcome } from "./welcome.js";

console.log(welcome("wrold"));
EOF
git add src/app.js
git commit -m "feat: log welcome on start" >/dev/null

git switch -c hotfix/typo >/dev/null 2>&1
git switch main >/dev/null 2>&1

echo "" >> README.md
echo "Maintained for DL School Git lab." >> README.md
git add README.md
git commit -m "docs: lab maintainer note" >/dev/null

git switch feature/welcome >/dev/null 2>&1

echo ""
echo "✓ Created $APP"
echo "  Branches: main, feature/welcome (checked out), hotfix/typo"
echo "  Next: cd messy-app && git log --oneline --graph --all -12"
echo "  Then: git rebase main   # expect a conflict in src/welcome.js"
