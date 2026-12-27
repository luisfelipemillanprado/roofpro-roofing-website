---
name: shipping-changes
description: Use when the user asks to commit, push, open a pull request, merge, or put Roofpro changes live on Vercel ("súbelo a Vercel") - branch, Conventional Commit, PR, wait for the Vercel check, merge, verify the live site and delete the branch.
---

# Shipping Changes

Take approved work from the working tree to the live Vercel site
(`https://roofpro-roofing-website.vercel.app`, deployed from `main` of
`luisfelipemillanprado/roofpro-roofing-website`). Run it only when the user asks to commit,
push or publish; every step past the commit is outward facing. The VPS is a separate step
(the private `-prod` repo), synced only when the user asks for it.

## 1. Before committing

- Every gate in the `verifying-changes` skill is green.
- `git status` holds only the approved changes; never stage `.env*`,
  `.claude/settings.local.json` or anything with a secret.
- Work on a branch, never on `main`. Name it by type and topic (`fix/mist-soft`,
  `feat/floating-contact-size`, `chore/final-review`):

  ```bash
  git switch -c <type>/<topic>   # or stay on the branch already created for the work
  ```

## 2. Commit

Conventional Commits, enforced by commitlint at `commit-msg`: a lowercase type and an
optional scope, then a lowercase summary of the result, not of the edit
(`fix(theme): the alternate sections grey eases to #f5f6f7`). End the body with the
attribution lines the session gives. Write the message to a file in the scratchpad, so
quotes and line breaks survive the shell:

```bash
git add <files>
git commit -F <scratchpad>/msg.txt
```

The `pre-commit` hook runs lint-staged (Prettier + ESLint); if it rewrites a file, check the
diff and commit again. Never skip the hooks.

## 3. Push and open the pull request

```bash
git push -u origin <branch>
gh pr create --base main --title "<the commit summary>" --body-file <scratchpad>/pr.md
```

The body says what changed and why, lists the gates that passed, and ends with the session's
pull request attribution line.

## 4. Wait for the Vercel check

The PR head gets a `Vercel` commit status; poll it instead of guessing:

```bash
gh api repos/luisfelipemillanprado/roofpro-roofing-website/commits/<head-sha>/status -q .state
```

`pending` → wait a minute and ask again; `success` → merge; `failure`/`error` → read the
build log through the status `target_url`, fix, push again. Never merge a red build.

## 5. Merge

Only when the user asked for the change to go live:

```bash
gh pr merge <number> --merge
```

Merge commits, not squash: the history keeps each branch as it was reviewed. Then poll the
same status on the merge commit of `main` until the production deploy is `success`.

## 6. Verify live

Check the change itself on the live site, not only that it answers:

```bash
curl -s -o /dev/null -w "%{http_code}\n" https://roofpro-roofing-website.vercel.app/
curl -s -o /dev/null -w "%{http_code}\n" https://roofpro-roofing-website.vercel.app/es
```

For a style change, fetch the page's CSS chunk and grep the new value; for copy, grep the
HTML. New images on Vercel's optimizer may answer 402 (quota); that is accepted, don't raise
it.

## 7. Clean up

```bash
git switch main && git pull --ff-only
git branch -d <branch> && git push origin --delete <branch>
```

Report the PR number, the merge commit and what was checked live.
