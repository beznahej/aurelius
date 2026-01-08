# GitHub Setup Guide for Aurelius

## Prerequisites

- GitHub account (create at [github.com](https://github.com))
- Git installed on your machine
- SSH key configured (optional but recommended)

## Step-by-Step Setup

### 1. Create a New Repository on GitHub

1. Go to [github.com/new](https://github.com/new)
2. Enter repository name: `aurelius`
3. Add description: "Google Photos management service with AI duplicate detection and compression"
4. Choose visibility: Public (or Private if you prefer)
5. **Do NOT initialize with README** (we already have one)
6. Click "Create repository"

### 2. Add Remote to Local Repository

After creating the repository on GitHub, you'll see setup instructions. Follow these commands:

```bash
# Navigate to your project directory
cd /Users/jehanzeb/_development/aurelius

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/aurelius.git

# Verify remote was added
git remote -v
```

**Output should show:**
```
origin  https://github.com/YOUR_USERNAME/aurelius.git (fetch)
origin  https://github.com/YOUR_USERNAME/aurelius.git (push)
```

### 3. Rename Branch to Main (Optional)

GitHub defaults to `main` instead of `master`:

```bash
git branch -M main
```

### 4. Push to GitHub

```bash
git push -u origin main
```

This will:
- Push all commits to GitHub
- Set `origin/main` as the tracking branch
- Make GitHub your default remote

### 5. Verify on GitHub

1. Go to your repository: `https://github.com/YOUR_USERNAME/aurelius`
2. You should see all your files and commits
3. Check the "Actions" tab - CI/CD workflows should be available

## SSH Setup (Recommended)

For secure authentication without entering password each time:

### Generate SSH Key

```bash
ssh-keygen -t ed25519 -C "your_email@example.com"
```

Press Enter for all prompts to use defaults.

### Add SSH Key to GitHub

1. Copy your SSH key:
   ```bash
   cat ~/.ssh/id_ed25519.pub
   ```

2. Go to [GitHub Settings > SSH Keys](https://github.com/settings/ssh)
3. Click "New SSH key"
4. Paste the key and save

### Update Remote URL to SSH

```bash
git remote set-url origin git@github.com:YOUR_USERNAME/aurelius.git
```

## GitHub Features Ready

Your repository now has:

✅ **CI/CD Pipeline** (`.github/workflows/build-and-test.yml`)
- Runs on every push and pull request
- Tests on Node 18 and 20
- Builds, lints, and tests all workspaces

✅ **Issue Templates** (`.github/ISSUE_TEMPLATE/`)
- Bug Report template
- Feature Request template
- Guides users on reporting issues

✅ **Pull Request Template** (`.github/PULL_REQUEST_TEMPLATE/`)
- Ensures consistent PR descriptions
- Links related issues
- Checklist for contributors

✅ **Contributing Guide** (`.github/CONTRIBUTING.md`)
- Development setup instructions
- Code style guidelines
- Commit message conventions
- Testing requirements

✅ **Security Policy** (`.github/SECURITY.md`)
- Vulnerability reporting process
- Security best practices
- Supported versions

✅ **Code of Conduct** (`.github/CODE_OF_CONDUCT.md`)
- Community guidelines
- Enforcement policies
- Reporting procedures

## Protecting Main Branch (Recommended)

1. Go to repository Settings > Branches
2. Click "Add rule" under "Branch protection rules"
3. Set branch name to: `main`
4. Enable:
   - ✅ Require pull request reviews before merging
   - ✅ Require status checks to pass
   - ✅ Require branches to be up to date
   - ✅ Dismiss stale pull request approvals
   - ✅ Require code review from code owners

## Add Collaborators

1. Go to Settings > Collaborators
2. Click "Add people"
3. Search for GitHub username
4. Select role (Maintain, Write, or Read)
5. Send invitation

## Repository Settings Recommendations

### General
- ✅ Template repository: No
- ✅ Private: Choose based on preference

### Code and automation
- ✅ Enable Dependabot alerts
- ✅ Enable Dependabot security updates
- ✅ Enable secret scanning

### Danger zone
- Keep as is unless needed

## Workflow: Development Process

1. **Create Feature Branch**
   ```bash
   git checkout -b feature/feature-name
   ```

2. **Make Changes**
   - Edit code
   - Run tests: `npm run build && npm run lint`

3. **Commit Changes**
   ```bash
   git add .
   git commit -m "feat: add feature description"
   ```

4. **Push to GitHub**
   ```bash
   git push origin feature/feature-name
   ```

5. **Create Pull Request**
   - Go to your repository on GitHub
   - Click "Compare & pull request"
   - Fill in PR template
   - Request reviewers
   - Wait for CI/CD checks to pass

6. **Review and Merge**
   - Address reviewer feedback
   - Once approved, click "Merge pull request"
   - Delete feature branch

## Useful GitHub Features

### Issues
- Track bugs and features
- Assign to team members
- Use labels and milestones
- Link to pull requests

### Projects
- Create Kanban boards
- Track progress
- Organize work

### Discussions
- Q&A from community
- Show and tell
- Announcements

### Wiki
- Project documentation
- Getting started guides
- API documentation

### Releases
- Tag stable versions
- Create release notes
- Attach binaries

## Commands Summary

```bash
# Add remote
git remote add origin https://github.com/YOUR_USERNAME/aurelius.git

# Rename branch
git branch -M main

# Push to GitHub
git push -u origin main

# Update remote URL to SSH
git remote set-url origin git@github.com:YOUR_USERNAME/aurelius.git

# View remote
git remote -v

# Create feature branch
git checkout -b feature/feature-name

# Push feature branch
git push origin feature/feature-name
```

## Troubleshooting

### "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/aurelius.git
```

### "Permission denied (publickey)"
- Check SSH key is added to GitHub
- Run: `ssh -T git@github.com`
- If fails, add SSH key to ssh-agent: `ssh-add ~/.ssh/id_ed25519`

### "fatal: The current branch main has no upstream tracking information"
```bash
git push -u origin main
```

### CI/CD not running
1. Check `.github/workflows/build-and-test.yml` exists
2. Go to Actions tab on GitHub
3. Check for error messages
4. Ensure Node.js dependencies are installable

## Next Steps

1. ✅ Create repository on GitHub
2. ✅ Push local repository
3. ⏭️ Configure branch protection rules
4. ⏭️ Add team members and collaborators
5. ⏭️ Create GitHub Projects board
6. ⏭️ Start development with feature branches

## Resources

- [GitHub Docs](https://docs.github.com)
- [Git Documentation](https://git-scm.com/doc)
- [GitHub Flow Guide](https://guides.github.com/introduction/flow/)
- [Conventional Commits](https://www.conventionalcommits.org/)

---

**Happy pushing! 🚀**
