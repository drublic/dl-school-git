# Lab — messy repo recovery

**Pairs · ~30–40 minutes** in the final block.

You start from a **prepared messy repository**, not from an empty GitHub project. Goal: clean history with rebase, resolve a conflict, open a reviewable PR, and optionally use a worktree.

## Setup (once per machine)

**Preferred:** clone the prepared repo (starts on `feature/welcome`):

```bash
git clone -b feature/welcome https://github.com/drublic/dl-school-git-messy.git
cd dl-school-git-messy
```

**Alternative (offline / regenerate):** from this `lab/` folder:

```bash
chmod +x setup-messy-repo.sh
./setup-messy-repo.sh
cd messy-app
```

What you get:

- `main` ahead with a recent commit
- `feature/welcome` that diverged and will conflict on merge/rebase
- A second branch `hotfix/typo` for the worktree stretch
- A few noisy commits so `git log --oneline --graph --all` looks “real”

## Core path

1. **Orient**

   ```bash
   git status
   git log --oneline --graph --all -15
   git branch -vv
   ```

2. **Rebase the feature onto main**

   ```bash
   git switch feature/welcome
   git rebase main
   ```

   You will hit a conflict in `src/welcome.js` (or `README.md` depending on the script version).

3. **Resolve · continue**

   - Open the conflicted file, pick/combine the right content, remove conflict markers
   - `git add <file>`
   - `git rebase --continue`
   - If it goes sideways: `git rebase --abort` and try again

4. **Ship a PR shape (local dry-run)**

   ```bash
   git log main..HEAD --oneline
   # Optionally: create a GitHub repo, add remote, push branch, open PR
   git push -u origin feature/welcome   # after you add a remote
   ```

5. **Protect main (stretch)**  
   On GitHub: Settings → Branches → require PR before merge.

## Stretch — worktree

Keep `feature/welcome` checked out where you are. In a second folder, work the hotfix:

```bash
# from messy-app/
git worktree add ../messy-app-hotfix hotfix/typo
cd ../messy-app-hotfix
# fix the typo → commit
git worktree list
# when done:
cd ../messy-app
git worktree remove ../messy-app-hotfix
```

## Done when

- [ ] `feature/welcome` rebases cleanly onto `main`
- [ ] Conflict resolved without leaving `<<<<<<<` markers
- [ ] You can explain merge vs rebase in one sentence
- [ ] (Stretch) Hotfix landed via a worktree without stashing the feature WIP

## Reset

```bash
# Preferred: delete your clone and clone again
rm -rf dl-school-git-messy
git clone -b feature/welcome https://github.com/drublic/dl-school-git-messy.git

# Or regenerate locally from lab/
rm -rf messy-app messy-app-hotfix
./setup-messy-repo.sh
```
