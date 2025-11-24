# GitHub Setup Instructions

## Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com) and sign in to your account
2. Click the "+" icon in the top right corner and select "New repository"
3. Configure your repository:
   - **Repository name:** `group19_event-management-system`
   - **Description:** "Event Management System by Group 19"
   - **Visibility:** Select **Public**
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)

4. Click "Create repository"

## Step 2: Connect Your Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these in your terminal:

```powershell
# Add the remote repository
git remote add origin https://github.com/YOUR-USERNAME/group19_event-management-system.git

# Verify the remote was added
git remote -v

# Push your commits to GitHub
git push -u origin master
```

**Replace `YOUR-USERNAME` with your actual GitHub username!**

## Step 3: Verify on GitHub

1. Refresh your repository page on GitHub
2. You should see all your files
3. Click on "Commits" to verify all three commits are there:
   - Initial setup - Added README.md and .gitignore
   - Progress update - Added project structure, frontend files, and basic Express server
   - Final version - Added MVC architecture, API endpoints, tests, and comprehensive documentation

## Step 4: Get Your Repository Link

Your repository URL will be:
```
https://github.com/YOUR-USERNAME/group19_event-management-system
```

## Step 5: Add Link to Basecamp

1. Go to your Basecamp project
2. Navigate to the "Docs & Files" section
3. Create a new document or message with the title "GitHub Repository"
4. Add your repository link: `https://github.com/YOUR-USERNAME/group19_event-management-system`
5. Mention that the repository is public and contains:
   - Comprehensive README with setup instructions
   - Three commits showing project progression
   - Complete project structure with MVC architecture
   - API documentation
   - Contributing guidelines

## Quick Commands Reference

```powershell
# View commit history
git log --oneline

# View remote repositories
git remote -v

# Push changes to GitHub
git push origin master

# Pull changes from GitHub
git pull origin master

# Check repository status
git status
```

## Troubleshooting

### If you get authentication errors:
1. You may need to use a Personal Access Token instead of your password
2. Go to GitHub Settings → Developer settings → Personal access tokens
3. Generate a new token with 'repo' scope
4. Use the token as your password when pushing

### If remote already exists:
```powershell
git remote remove origin
git remote add origin https://github.com/YOUR-USERNAME/group19_event-management-system.git
```

## Additional Tips

- Keep your repository updated with regular commits
- Use meaningful commit messages
- Add collaborators from your team through GitHub repository settings
- Enable GitHub Pages if you want to host the frontend online

---

**Remember:** Make sure your repository is set to **PUBLIC** so it can be accessed and reviewed!
