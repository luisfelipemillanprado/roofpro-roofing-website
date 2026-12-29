---
name: shipping-changes
description: Use when the user asks to commit, push, open a pull request, merge, or put Roofpro changes live on Vercel ("súbelo a Vercel") - branch, Conventional Commit, PR, wait for the Vercel check, merge, verify the live site and delete the branch.
---

# Shipping Changes

Take approved work from the working tree to the live Vercel site
(`https://roofpro-roofing-website.vercel.app`, deployed from `main` of
`luisfelipemillanprado/roofpro-roofing-website`). Run it only when the user asks to commit,
push or publish; every step past the commit is outward facing. The VPS is a separate step
(the private `-prod` repo), synced only when the user asks for it; step 8 covers it.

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

## 8. Sync the VPS (only when the user asks)

The VPS (Contabo, Dokploy) deploys the private
`luisfelipemillanprado/roofpro-roofing-website-prod` repo, whose history is one
`chore: sync with the public site at <sha>` commit per sync holding the exact tree of public
`main`. A push to its `main` deploys by itself.

1. **Snapshot `main` into a shallow clone** in the scratchpad, never force pushing:

   ```bash
   gh repo clone luisfelipemillanprado/roofpro-roofing-website-prod <scratchpad>/prod -- --depth 1
   cd <scratchpad>/prod && git rm -rq .
   (cd <project> && git archive <main-sha>) | tar -x -C <scratchpad>/prod && git add -A
   ```

   Check that `git ls-files` equals `git ls-tree -r --name-only <main-sha>` of the public
   repo and that no `.env` or credentials file is staged, then commit with the session's
   attribution and `git -c core.hooksPath=/dev/null commit` (the prod clone has no modules
   for the hooks) and push.

2. **The push deploys.** Dokploy's GitHub App (`Dokploy-2026-12-29-4xl630`, installed on the
   prod repo only) starts a deploy on every push to its `main`. Watch it, or start one by
   hand if it never shows, through the Dokploy API
   (`https://vmi2956971.contaboserver.net/api`, header `x-api-key` read from the user's
   `apis-dokploy.txt`, never printed): `deployment.all?applicationId=Arz9nsqzxu9PpVWEwqh4F`
   lists the deploys (the newest carries the commit title), `POST application.deploy` starts
   one, and `application.one` shows `applicationStatus` until it leaves `running`.

3. **Verify the VPS** at `https://roofpro-web-z5sncs-336fd3-62-146-175-137.sslip.io`:
   `/api/health` answers `{"status":"ok"}`, the main routes answer 200, and the visible text
   of the pages matches Vercel. The build is the repo's `Dockerfile` with `start-first` and
   rollback, so a failed container never replaces the running one; a failed deploy shows in
   `deployment.all` while the site keeps serving the previous image.

4. **Delete the clone.** Report the prod commit, the deploy status and what was checked.
