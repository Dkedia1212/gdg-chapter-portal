# Contributing

Everyone works the same way: **issue → branch → pull request → review → merge.**
Nobody pushes directly to `main`. GitHub blocks it.

## 1. Pick an issue

- Find an issue on the project board (**GDG Portal Board**) or in the Issues tab.
- Mentors assign issues. If you want one, comment on it and ask.
- Check **Depends on** first. If those issues aren't done, talk to your team lead before starting.
- Move the card to **In Progress** when you start.

## 2. Create a branch

Always branch from an up-to-date `main`:

```bash
git checkout main
git pull
git checkout -b feature/26-task-crud-api
```

Branch names:

| Prefix                       | Use for                       | Example                  |
| ---------------------------- | ----------------------------- | ------------------------ |
| `feature/<issue>-short-desc` | New functionality             | `feature/14-login-page`  |
| `fix/<issue>-short-desc`     | Bug fixes                     | `fix/88-sidebar-overlap` |
| `chore/short-desc`           | Tooling, config, dependencies | `chore/update-eslint`    |
| `docs/short-desc`            | Documentation only            | `docs/setup-guide`       |

Use lowercase and hyphens. Keep it short.

## 3. Commit with Conventional Commits

Each commit message starts with a type:

| Type        | Meaning                                                 |
| ----------- | ------------------------------------------------------- |
| `feat:`     | A new feature                                           |
| `fix:`      | A bug fix                                               |
| `docs:`     | Documentation only                                      |
| `chore:`    | Tooling, config, dependencies                           |
| `test:`     | Adding or changing tests                                |
| `refactor:` | Code change that neither fixes a bug nor adds a feature |

Examples:

```
feat: add login form with email validation
fix: hide finance link for members
docs: explain how to run the seed script
```

Small commits are easier to review than one giant commit.

## 4. Before you open a pull request

In every package you changed (`client/` and/or `server/`):

```bash
npm run lint
npm run build
```

Then read your own diff top to bottom. You will catch things.

## 5. Open a pull request

```bash
git push -u origin feature/26-task-crud-api
```

Then open a PR on GitHub (or run `gh pr create`). Fill in the template:

- Write `Closes #26` so the issue closes when the PR merges.
- Explain **how to test** your change.
- Add screenshots for UI changes.

Move the card to **In Review**.

## 6. Review rules

- Every PR needs **at least 1 approving review** and a **green CI check** before it can merge.
- Review others' PRs too. It is part of the job, not extra work.
- As a reviewer: be kind, be specific, and explain _why_. Suggest, don't demand.
- As an author: reply to every comment, push fixes as new commits, then ask for another look.

## 7. Merge

- Once approved and green, the author merges (use **Squash and merge**).
- Delete the branch after merging.
- The issue closes automatically and the card moves to **Done**.

## Team roles

Each team has a Team Lead, UI/UX Designer, Frontend, Backend, QA/Docs and DevOps/Git Manager. **Everyone codes.** Your role is the area you own, not the only thing you touch. Roles rotate at the end of week 2.

## Getting help

Stuck for more than 30 minutes? Ask your team first, then your mentor. Comment on the issue with what you tried. That helps the next person too.
