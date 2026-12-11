---
name: commit-and-pr
description: The house way to commit in this repo (nemiliztli/landing-test): feature branch from an up-to-date main, explicit staging (the repo is public), checks, a commit message with attribution, a PR with the Summary/Evidence/Merge Danger body, a merge commit into main, local sync, and a check that the GitHub Pages deploy passed. Use it whenever the user asks to commit, push, save changes to git, open or create a PR, or merge to main in this repo, including short asks like "commit this", "commit it like last time" or "open a PR and merge it".
---

# Commit and PR flow

Every change reaches `main` through a branch, a PR and a merge commit, never by committing on `main` directly. Each push to `main` redeploys the live public site, https://nemiliztli.github.io/landing-test/ (`.github/workflows/deploy.yml`), so merging is the same as publishing.

Run this flow only when the user asks for a commit, push, PR or merge. Doing one step does not authorize the next unless the user asked for it; the usual ask in this repo is the whole flow, ending with the merge.

## 1. Start from a synced main

```bash
git fetch origin && git status -sb
```

Expect `## main...origin/main` with no "behind". If you're behind, `git pull` first. Look at every changed and untracked file before you decide what goes in.

## 2. Choose the files, then check them

Stage paths by name rather than `git add -A`. The repo is **public**, and a file pushed to it can't be truly removed, because forks, caches and the commit history keep it. Keep out:
- internal material: the design brief, the brandbook, anything marked confidential (`test_page.md` and `Brandbook_Nemili_Revisi*.pdf` are already in `.gitignore`)
- secrets and `.env*` files
- files unrelated to what the user asked to commit

If something new looks internal or you aren't sure, leave it out and ask.

Run the checks that apply to what changed, and stop and report if one fails:

| Change | Check |
|---|---|
| Code, styles, stories | `npm run lint`, `npx vitest --project storybook run`, `npx tsc -b` |
| Anything in `src/`, `public/`, `index.html`, `vite.config.ts` or the workflow | also `npm run build -- --base=/landing-test/`, then `rm -rf dist` |
| Docs, `.gitignore`, agent files only | none |

The deployed site is served from `/landing-test/`, so the base path is passed only in the deploy build. A root-absolute URL in JSX (`"/icons.svg"`) breaks there: use `` `${import.meta.env.BASE_URL}icons.svg` `` instead. `index.html` and imported assets are rewritten automatically.

## 3. Branch and commit

```bash
git switch -c <short-kebab-description>      # e.g. ignore-internal-docs
git add <paths...>
git commit -F - <<'EOF'
<Imperative subject, ~50 chars, no period>

<Why the change exists, wrapped at ~72 chars. Bullets are fine for
several parts.>

<attribution trailer, if your environment specifies one>
EOF
git push -u origin <branch>
```

If your harness gives a commit attribution line (Claude Code does: `Co-Authored-By: ...`), put it last. Heredocs are bash syntax: on fish, write the message to a temporary file and use `git commit -F <file>`.

## 4. Open the PR

```bash
gh pr create --base main --head <branch> --title "<commit subject>" --body-file - <<'EOF'
...body...
EOF
```

The body has exactly these sections, kept brief:

````markdown
## Summary

<the smallest view that makes the change clear: a ```diff``` of the
file tree, config or call tree; a short tree; or pseudocode>

<one line on anything deliberately left out, if relevant>

## Evidence

- **Before:** <failing command, error or old state>
  **After:** <the checks from step 2 and their results>

## Merge Danger

**Door:** <two-way if a revert undoes it; one-way if not (data loss, published secrets)>

**Blast Radius:** <one word: none, live-site, build, tests...>

<what could go wrong after merge, especially on the live site>

<attribution line, if your environment specifies one for PRs>
````

## 5. Merge, or stop and ask

Before merging, ask: once this deploys, could the live site break, go blank, lose content, expose something, or behave in a way the user didn't ask for? Check the deploy setup when you're unsure (`gh api repos/nemiliztli/landing-test/pages`).

- **Something new and risky:** leave the PR open, put the risk in the PR body, and ask the user how to proceed. Offering a fix is usually the best first option.
- **Otherwise:**

```bash
gh pr merge <number> --merge     # merge commit; keep the branch
git switch main && git pull
```

**When the PR stops tracking files you keep locally** (`git rm --cached` plus a `.gitignore` entry), don't use `git switch main && git pull`. Your local `main` still tracks those files, so when the pull applies the merge it deletes them from disk. Back them up, then move `main` to the merge without switching through the old version:

```bash
git fetch origin
git merge-base --is-ancestor main origin/main && git checkout -B main origin/main
```

The ancestor check makes sure local `main` has no commits of its own, which the reset would throw away. Afterwards, check that the files are still there.

## 6. Check the deploy

Each merge into `main` starts `deploy.yml`. The run can take a few seconds to appear; retry if the lookup comes back empty:

```bash
id=$(gh run list --workflow deploy.yml --commit "$(git rev-parse HEAD)" --json databaseId --jq '.[0].databaseId')
gh run watch "$id" --exit-status
```

If the change affects what the site serves, also check that the live page and its assets return 200 (`curl -s -o /dev/null -w '%{http_code}' <url>`).

## 7. Report

Tell the user, briefly: the PR URL, that it's merged and `main` is synced, the deploy result, and anything you left out of the commit and why.
