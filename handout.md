# Git workshop — pre-session handout

**Course:** New Batch 11/2026 · AI Software Engineering  
**Session:** Git & GitHub · Mon, 7 Dec 2026 · 18:00–21:00 CET  
**TrainerIn:** Hans Reinl

**Please do this before we meet.**

The live workshop is to talk about collaboration, rebasing, and to try it out -- not for you to install git.  
This handout should take around **30–45 minutes**.  
If something fails, note where you got stuck and bring that to the session.

---

## 1. Confirm Git is installed

Do this on your terminal:

```bash
git --version
```

You want Git **2.x**. If the command is missing:

- **macOS:** install Xcode Command Line Tools (`xcode-select --install`) or [git-scm.com](https://git-scm.com)
- **Windows:** [git-scm.com](https://git-scm.com) (Git for Windows) · use **Git Bash** in the workshop
- **Linux:** `sudo apt install git` / `sudo dnf install git` (or your distro’s package)

---

## 2. One-time identity

Use the email on your GitHub account:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
git config --global --list
```

---

## 3. GitHub account

1. Sign up or log in at [github.com](https://github.com)
2. Create an empty repo named `git-warmup` (README optional)
3. Clone it locally and make one commit:

```bash
git clone https://github.com/YOUR_USER/git-warmup.git
cd git-warmup
echo "# Warmup" >> NOTES.md
git add NOTES.md
git commit -m "docs: add notes file"
git push -u origin main
```

HTTPS is fine for now. SSH is nicer long-term (see below).

---

## 4. Daily loop cheat sheet

| Goal | Command |
|------|---------|
| What’s changed? | `git status` |
| See the diff | `git diff` |
| Stage files | `git add path` or `git add -p` |
| Commit | `git commit -m "type: short why"` |
| Update from remote | `git pull` |
| Publish | `git push` |
| New branch | `git switch -c feature/my-change` |
| List branches | `git branch` |
| Switch branch | `git switch main` |

Commit message tip: **what / why**, not “update stuff”. Examples: `fix: correct header spacing`, `feat: add login form`.

---

## 5. Optional — SSH (skip if you don't have time)

```bash
ssh-keygen -t ed25519 -C "you@example.com"
# then add ~/.ssh/id_ed25519.pub in GitHub → Settings → SSH keys
ssh -T git@github.com
```

---

## 6. Bring to the session

- A laptop with Git working and a terminal you can open
- Your GitHub login
- Confirmation you pushed at least one commit to `git-warmup` (or any repo)
- Cursor or VS Code installed (CLI is the default path in class)

---

See you Tuesday.
