# Vibe Coding Bootcamp — Module 2 · Session 3
## Git & GitHub: Versionskontrolle & Kollaboration

**Total duration:** 3 hours (including 2×15 min breaks + hands-on lab)  
**Language:** English (DE toggle available in deck)  
**Audience:** Mixed — mostly first serious Git/terminal contact; ~3–4 developers in the room. Frame *why* before deep technical dives.  
**Trainer:** Hans Reinl  
**Date:** Thu, 27 Aug 2026  
**Presentation (source of truth):** [`index.html`](index.html) (Reveal.js)

**Prep:** Git should already be installed on participants’ machines (verify / troubleshoot only).

---

### Learning goals

By the end of this session, you will be able to:

- Explain **why we manage source code** — alone and in a team — before fancy commands
- Run the daily loop fluently: **add → commit → push → pull** (CLI + editor)
- Use **GitHub** for remotes, README, Issues, and reviewable PRs
- Keep **main protected** — feature branches, reviews, no direct commits
- Resolve a **merge conflict** calmly (and know when to rebase vs merge)
- Use **Cursor / Claude Code** with Git — branch first, commit small, never commit blind

---

### Session description

- Opening poll: who has used Git / terminal / AI tools
- Frame: why manage source code (solo history, collaboration, AI, habit > heroics)
- Why version control; Git as a time machine; core concepts
- Daily workflow: `git add → git commit → git push` (+ pull)
- GitHub: remote repo, README, Issues, pull requests
- **Practice:** create repo → push `main` · branch → PR → merge · intentional conflict
- Why you don’t work directly on `main`; branch protection
- Lab overview + AI: Cursor / Claude Code — branch first, granular commits (no Replit / Lovable sync pitch)
- Advanced stretch: merge vs rebase, stash, cherry-pick, bisect, CODEOWNERS
- Bonus: secret leak triage (rotate first)

---

### Timeline (180 minutes)

| Block | Content | Duration |
|---|---|---|
| Kickoff | Poll, why-Git frame, agenda, goals, trainer intro | 20 min |
| Mental model | Time machine, zones, branches (after the why) | 20 min |
| Practice: CLI + editor | Verify Git, first commit, editor / GitLens | 30 min |
| **Break** | | **15 min** |
| GitHub · sync · Issues | Remote, push practice, README / `.gitignore`, Issues, SSH | 20 min |
| Practice: PR + conflicts | Branch → PR → merge · intentional conflict · protect main (stretch) | 30 min |
| **Break** | | **15 min** |
| Lab · CI · AI tools | Lab overview, CI/CD, branch-first + small commits | 28 min |
| Wrap-up | Homework + Q&A | 2 min |

**Optional bonus (after wrap-up):** secret-leak triage — rotate first, then history cleanup.

---

### Lab (pairs · ~28 min in final block)

**Core path**

1. Create GitHub repo `ai-lab-[your-name]`, README, push `main`
2. Scaffold a tiny app with Cursor / Claude Code → review diff → commit → push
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

---

### Trainer notes (this cohort)

- Female-dominated group — don’t open with a deep technical dive; span the *why* first
- Terminal may be a first touch for many; normalize questions; “practice makes permanent”
- When stuck: ask the AI how the command went — then do it again
- Avoid Lovable-style “kept in sync” as a Git story; prefer real local Git workflow
