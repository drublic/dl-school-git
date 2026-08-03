# AI Software Engineering Bootcamp — Module 1 · Foundations
## Mastering Git & GitHub

**Total duration:** 3 hours (including 2×15 min breaks + hands-on lab)  
**Language:** English  
**Audience:** Advanced group — move fast on basics; stretch tracks for seniors  
**Trainer:** Hans Reinl  
**Date:** Mon, 3 Aug 2026  
**Presentation (source of truth):** [`index.html`](index.html) (Reveal.js)

---

### Learning goals

By the end of this session, you will be able to:

- Explain why **version control** is non-negotiable for vibe coding with AI
- Run the daily loop fluently: **add → commit → push → pull** (CLI + editor)
- Use **GitHub** for remotes, README, Issues, and reviewable PRs
- Keep **main protected** — feature branches, reviews, no direct commits
- Resolve a **merge conflict** calmly (and know when to rebase vs merge)
- Steer **Cursor / Claude Code / Replit** so AI changes stay reviewable in Git

---

### Session description

- Why version control matters for vibe / AI coding (undo + review surface)
- Git as a time machine; core concepts: repository, commit, branch, merge
- Daily workflow: `git add → git commit → git push` (+ pull)
- GitHub: remote repo, README, Issues, pull requests
- **Practice:** create repo → push `main` · branch → PR → merge · intentional conflict
- Why you don’t work directly on `main`; branch protection
- Lab overview + AI tools: Cursor, Claude Code, Replit — reviewable commits
- Advanced stretch: merge vs rebase, stash, cherry-pick, bisect, CODEOWNERS
- Bonus: secret leak triage (rotate first)

---

### Timeline (180 minutes)

| Block | Content | Duration |
|---|---|---|
| Kickoff | Advanced framing, agenda, goals | 10 min |
| Why Git + mental model | Chaos, time machine, three zones, branches | 30 min |
| Practice: CLI + editor | Install verify (skip if ready), add → commit → push | 30 min |
| **Break** | | **15 min** |
| GitHub, Issues, PRs | Remote, README, Issues, protected main | 20 min |
| Practice: branch → PR | Feature branch → PR → review | 30 min |
| **Break** | | **15 min** |
| Lab + advanced | Conflict lab, CI, AI tools, stretch | 28 min |
| Wrap-up | Homework + Q&A | 2 min |

---

### Lab (pairs · ~28 min in final block)

**Core path**

1. Create GitHub repo `ai-lab-[your-name]`, README, push `main`
2. Scaffold a tiny app with Cursor / Claude Code / Replit → review diff → commit → push
3. `feature/tweak` branch → change → commit → push → PR → merge
4. Together: both edit the **same line** on divergent branches → merge → resolve conflict → commit

**Stretch (advanced)**

- Enable branch protection on `main`
- Rebase feature onto `main`
- Open an Issue and link with `Fixes #1`
- Optional: minimal GitHub Actions CI

---

### Homework

Repository `my-learning-journal` — daily markdown notes, ≥7 commits, one self-PR.

**Advanced bonus:** protect `main` + CODEOWNERS · clean rebase · CI workflow + GitHub Pages
