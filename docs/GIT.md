# Git rules

- Never commit or push directly to `main`.
- Review with `git status` and `git diff` before staging.
- Stage selectively (`git add -p` or named paths). No blind “commit all.”
- Prefer small commits with clear messages (`feat:` / `fix:` / `docs:` / `chore:`).
- Never commit secrets, `.env`, credentials, or API keys. Keep them out via `.gitignore`.
- Do not use `--no-verify`, force-push to shared branches, or rewrite published history unless a human explicitly asks.
- Respect pre-commit / pre-push hooks when present; fix failures instead of skipping hooks.
- After finishing: leave a clean working tree, or clearly say what is still WIP.
- Open a PR for reviewable work; link Issues with `Fixes #n` when relevant.
- For this workshop’s live practices, prefer the participant handout repo `git-warmup`. For the recovery lab, prefer `https://github.com/drublic/dl-school-git-messy` (instructions: `LAB.md` in that repo; or regenerate via `lab/setup-messy-repo.sh` → `lab/messy-app`). Do not invent a new demo repo unless asked.
- Never do a new branch for a new change. Always commit directly to main.
