# Quick GitHub Deployment Commands

**Copy and paste these commands to deploy to GitHub Pages!** 📋

---

## 🎯 Initial Setup (First Time Only)

Already done! ✅
- [x] Git initialized
- [x] Initial commit created
- [x] Ready to push to GitHub!

---

## 📤 Push to GitHub (Replace YOUR-USERNAME)

### Step 1: Add Remote Repository
```powershell
git remote add origin https://github.com/YOUR-USERNAME/pattern-maker-office-addin.git
```

### Step 2: Rename Branch
```powershell
git branch -M main
```

### Step 3: Push to GitHub
```powershell
git push -u origin main
```

**Enter your GitHub credentials when prompted.**

---

## 🌐 After Enabling GitHub Pages

Your site will be live at:
```
https://YOUR-USERNAME.github.io/pattern-maker-office-addin/
```

---

## 📝 Update Manifest for Production

### Quick Find & Replace in manifest.xml:

**Find:**
```
https://localhost:3000
```

**Replace with:**
```
https://YOUR-USERNAME.github.io/pattern-maker-office-addin
```

**Files to update:** manifest.xml (all occurrences)

---

## 🔄 Commit Updated Manifest

```powershell
git add manifest.xml
git commit -m "Update manifest URLs for GitHub Pages"
git push
```

---

## 🎯 Future Updates

### When you make changes:

```powershell
# Add all changed files
git add .

# Commit with message
git commit -m "Your update description here"

# Push to GitHub
git push
```

**GitHub Pages will auto-deploy in 1-2 minutes!**

---

## 📊 Check Status

```powershell
# See what changed
git status

# See commit history
git log --oneline

# See remote URL
git remote -v
```

---

## 🆕 Quick Updates

### Update HTML/CSS/JS:
```powershell
git add src/
git commit -m "Update UI and functionality"
git push
```

### Update Documentation:
```powershell
git add *.md
git commit -m "Update documentation"
git push
```

### Update Icons:
```powershell
git add assets/
git commit -m "Add professional icons"
git push
```

---

## 🔧 Useful Git Commands

### Undo Last Commit (before push):
```powershell
git reset --soft HEAD~1
```

### See Differences:
```powershell
git diff
```

### Create Version Tag:
```powershell
git tag v1.0.0
git push --tags
```

---

## 🌿 Branching (Recommended)

### Create development branch:
```powershell
git checkout -b development
# Make changes
git add .
git commit -m "New feature"
git push -u origin development
```

### Merge to main when ready:
```powershell
git checkout main
git merge development
git push
```

---

## 📱 Your Production URLs

After deployment, test these:

**Manifest:**
```
https://YOUR-USERNAME.github.io/pattern-maker-office-addin/manifest.xml
```

**Task Pane:**
```
https://YOUR-USERNAME.github.io/pattern-maker-office-addin/src/taskpane/taskpane.html
```

**Commands:**
```
https://YOUR-USERNAME.github.io/pattern-maker-office-addin/src/commands/commands.html
```

---

## ✅ Deployment Checklist

- [ ] Created GitHub repository
- [ ] Pushed code: `git push -u origin main`
- [ ] Enabled GitHub Pages in Settings
- [ ] Updated manifest.xml URLs
- [ ] Pushed updated manifest
- [ ] Tested URLs in browser
- [ ] Sideloaded in PowerPoint
- [ ] Confirmed add-in works!

---

## 🎉 You're Done!

Your add-in is live on GitHub Pages!

**Next Steps:**
1. Test thoroughly
2. Share manifest.xml with users
3. Consider custom domain (optional)
4. Submit to Microsoft AppSource (for global distribution)

---

© 2026 SOFT AND TECH SOLUTIONS
