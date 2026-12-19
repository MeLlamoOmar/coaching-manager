# Git Workflow & Cheat Sheet

## 1. Branching Strategy

This project follows a simplified Git Flow strategy.

| Branch | Purpose |
|---|---|
| `main` | Stable releases |
| `develop` | Integration of completed features |
| `feature/*` | New functionality |
| `fix/*` | Bug fixes |
| `refactor/*` | Code improvements |
| `docs/*` | Documentation |
| `test/*` | Testing |
| `chore/*` | Project maintenance |

### Branch Naming Examples

```text
feature/data-modeling
feature/associate-management
feature/coaching-management
feature/form-preparation
feature/queue-management
fix/checkbox-toggle
refactor/core-services
docs/update-readme
test/coaching-service
chore/project-setup
```

## 2. Git Cheat Sheet

### Repository Management

| Command | Description |
|---|---|
| `git init` | Initialize a repository |
| `git clone <url>` | Clone a repository |
| `git status` | Check working directory status |
| `git remote -v` | List remote repositories |
| `git remote add origin <url>` | Add a remote repository |

### Branch Management

| Command | Description |
|---|---|
| `git branch` | List local branches |
| `git branch -a` | List local and remote branches |
| `git branch <name>` | Create a branch |
| `git switch <name>` | Switch to a branch |
| `git switch -c <name>` | Create and switch to a branch |
| `git switch -` | Switch to the previous branch |
| `git branch -m <name>` | Rename current branch |
| `git branch -d <name>` | Delete a merged branch |
| `git branch -D <name>` | Force-delete a branch |
| `git push origin --delete <name>` | Delete a remote branch |

### Changes & Commits

| Command | Description |
|---|---|
| `git add .` | Stage all changes |
| `git add <file>` | Stage a specific file |
| `git add -p` | Stage changes interactively |
| `git commit -m "message"` | Create a commit |
| `git commit --amend` | Modify the latest commit |
| `git diff` | View unstaged changes |
| `git diff --staged` | View staged changes |
| `git restore <file>` | Discard unstaged changes |
| `git restore --staged <file>` | Unstage a file |
| `git revert <hash>` | Reverse a commit with a new commit |

### Remote Operations

| Command | Description |
|---|---|
| `git fetch` | Fetch remote changes |
| `git pull` | Fetch and integrate remote changes |
| `git pull --ff-only` | Pull without creating merge commits |
| `git push` | Push local commits |
| `git push -u origin <branch>` | Push and configure upstream |
| `git fetch --prune` | Remove obsolete remote references |

### History & Inspection

| Command | Description |
|---|---|
| `git log` | View commit history |
| `git log --oneline` | View condensed history |
| `git log --oneline --graph --all` | Visualize branch history |
| `git show <hash>` | Inspect a commit |
| `git diff develop...HEAD` | Review current feature changes |

### Stash

| Command | Description |
|---|---|
| `git stash` | Temporarily save tracked changes |
| `git stash -u` | Include untracked files |
| `git stash list` | List saved stashes |
| `git stash pop` | Restore and remove a stash |
| `git stash apply` | Restore without removing |
| `git stash drop` | Delete a stash |

### Tags & Releases

| Command | Description |
|---|---|
| `git tag` | List tags |
| `git tag -a v0.1.0 -m "Release"` | Create an annotated tag |
| `git push origin v0.1.0` | Publish a tag |

---

## 3. Development Workflow

### Step 1 — Synchronize develop

```bash
git switch develop
git pull --ff-only
```

### Step 2 — Create a feature branch

```bash
git switch -c feature/feature-name
```

### Step 3 — Implement the feature

Write code, create tests, and validate the implementation.

Review changes before committing.

```bash
git status
git diff
```

### Step 4 — Commit changes

```bash
git add .
git diff --staged
git commit -m "feat(scope): description"
```

Multiple small commits are encouraged.

### Step 5 — Publish the branch

```bash
git push -u origin feature/feature-name
```

Subsequent pushes:

```bash
git push
```

### Step 6 — Create a Pull Request

On GitHub:

- Base branch: `develop`
- Compare branch: `feature/feature-name`
- Add a clear title and description.
- Review the changes.
- Request a code review.

### Step 7 — Address review comments

If changes are requested:

```bash
git add .
git commit -m "fix(scope): address review feedback"
git push
```

Do not create another branch for review corrections.

### Step 8 — Merge

Once approved, use **Squash and merge** on GitHub.

Delete the remote feature branch after merging.

### Step 9 — Clean up

```bash
git switch develop
git pull --ff-only
git branch -d feature/feature-name
git fetch --prune
```

If Git refuses to delete the local branch after a squash merge, verify that the Pull Request was successfully merged before using:

```bash
git branch -D feature/feature-name
```

### Step 10 — Start the next feature

Repeat the workflow.

---

## 4. Conventional Commits

All commit messages should follow the Conventional Commits specification.

### Format

```text
type(scope): description
```

The scope is optional.

### Commit Types

| Type | Purpose |
|---|---|
| `feat` | Introduce a new feature |
| `fix` | Fix a bug |
| `refactor` | Improve code without changing behavior |
| `test` | Add or update tests |
| `docs` | Update documentation |
| `chore` | Maintenance and configuration |
| `style` | Code formatting |
| `perf` | Performance improvements |
| `build` | Build system and dependencies |
| `ci` | Continuous integration |

### Project Scopes

| Scope | Module |
|---|---|
| `core` | Business logic |
| `models` | Data models |
| `associates` | Associate management |
| `coaching` | Coaching management |
| `queue` | Queue management |
| `sheets` | Google Sheets integration |
| `jotform` | Jotform integration |
| `auth` | Authentication |
| `storage` | Local storage |
| `ui` | User interface |
| `extension` | Chrome extension configuration |

### Examples

```text
chore: initialize WXT project
feat(core): define initial data models
feat(associates): implement supervisor filtering
feat(coaching): identify pending coachings
feat(queue): implement job processing
feat(jotform): implement checkbox toggle
feat(sheets): fetch weekly coaching data
fix(core): handle empty associate lists
fix(auth): handle expired access tokens
refactor(core): simplify validation logic
test(coaching): add pending coaching tests
docs: update project roadmap
build: add Vitest dependency
```

### Commit Message Guidelines

- Write messages in English.
- Use the imperative mood.
- Keep the subject concise, preferably under 72 characters.
- Do not end the subject with a period.
- Describe what changed.
- Keep commits focused on a single logical change.
- Use a commit body when additional context is needed.

**Avoid:**

```text
changes
update
fixed stuff
testing
final version
```

**Prefer:**

```text
feat(core): implement coaching validation
fix(queue): prevent duplicate jobs
test(core): add validation tests
```

---

## 5. Release Workflow

When a development milestone is completed:

1. Create a Pull Request from `develop` to `main`.
2. Review and validate the changes.
3. Merge the Pull Request.
4. Create a version tag.

```bash
git switch main
git pull --ff-only
git tag -a v0.1.0 -m "Complete core business logic"
git push origin v0.1.0
```

### Semantic Versioning

```text
MAJOR.MINOR.PATCH
```

| Version | Purpose |
|---|---|
| `1.0.0` | Major release |
| `1.1.0` | Backward-compatible feature |
| `1.1.1` | Backward-compatible bug fix |
| `2.0.0` | Breaking changes |

---

## 6. Core Development Branches

| Stage | Branch |
|---|---|
| 1.0 — Project Setup | `chore/project-setup` |
| 1.1 — Data Modeling | `feature/data-modeling` |
| 1.2 — Associate Management | `feature/associate-management` |
| 1.3 — Coaching Management | `feature/coaching-management` |
| 1.4 — Form Preparation | `feature/form-preparation` |
| 1.5 — Validation | `feature/validation` |
| 1.6 — Queue Management | `feature/queue-management` |
| 1.7 — Core Testing | `test/core-integration` |

---

## 7. Definition of Done

Before merging a feature:

- [ ] Requirements are satisfied.
- [ ] TypeScript compiles without errors.
- [ ] Unit tests pass when applicable.
- [ ] Code is readable and maintainable.
- [ ] No unnecessary dependencies were introduced.
- [ ] No credentials or sensitive company data are included.
- [ ] Commit messages follow Conventional Commits.
- [ ] Code review is completed.
- [ ] Documentation is updated if necessary.

## 8. Golden Rules

- Never commit credentials, API keys, or OAuth tokens.
- Never commit real employee information.
- Never force-push shared branches.
- Avoid committing directly to `main` or `develop`.
- Keep features small and independent.
- Review changes before committing.
- Prefer simplicity over unnecessary complexity.
- Understand the code you write.

## References

- [Git Documentation](https://git-scm.com/doc)
- [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/)
- [Semantic Versioning](https://semver.org/)
