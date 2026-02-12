# GitHub Pages Deployment Guide

**Deploy Pattern Maker Office Add-in to GitHub Pages for FREE!** 🚀

---

## 📋 Prerequisites

- [x] Git initialized in project ✅ (Done!)
- [x] Initial commit created ✅ (Done!)
- [ ] GitHub account (create at https://github.com)
- [ ] GitHub Desktop (optional, recommended for Windows)

---

## 🚀 Step-by-Step Deployment

### Step 1: Create GitHub Repository (5 minutes)

#### Option A: Using GitHub Website

1. **Go to GitHub** → https://github.com/new

2. **Fill in repository details:**
   - Repository name: `pattern-maker-office-addin`
   - Description: `Create beautiful geometric patterns in PowerPoint - Office Add-in`
   - Visibility: **Public** (required for free GitHub Pages)
   - ❌ **Don't** initialize with README (we already have files!)

3. **Click "Create repository"**

4. **Copy your repository URL:**
   ```
   https://github.com/YOUR-USERNAME/pattern-maker-office-addin.git
   ```

---

#### Option B: Using GitHub Desktop (Easier for Windows)

1. **Download GitHub Desktop:**
   - https://desktop.github.com/
   - Install and sign in with GitHub account

2. **Open GitHub Desktop**

3. **File → Add Local Repository**
   - Choose folder: `PatternMaker-Office-Addin`

4. **Publish Repository:**
   - Click "Publish repository"
   - Name: `pattern-maker-office-addin`
   - Description: `Create beautiful geometric patterns in PowerPoint`
   - ❌ **Uncheck** "Keep this code private" (must be public for free Pages)
   - Click "Publish repository"

**Done!** Skip to Step 3 if using GitHub Desktop.

---

### Step 2: Push to GitHub (Using Command Line)

If you used GitHub Website to create repository:

```powershell
# Add remote (replace YOUR-USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR-USERNAME/pattern-maker-office-addin.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

**Enter your GitHub credentials when prompted.**

---

### Step 3: Enable GitHub Pages (2 minutes)

1. **Go to your repository on GitHub:**
   ```
   https://github.com/YOUR-USERNAME/pattern-maker-office-addin
   ```

2. **Click "Settings"** tab

3. **Scroll down to "Pages"** (in left sidebar)

4. **Configure GitHub Pages:**
   - **Source:** Deploy from a branch
   - **Branch:** `main`
   - **Folder:** `/ (root)`
   - Click **Save**

5. **Wait 1-2 minutes** for deployment

6. **Your site URL will be:**
   ```
   https://YOUR-USERNAME.github.io/pattern-maker-office-addin/
   ```

---

### Step 4: Verify Deployment (2 minutes)

**Test these URLs in your browser** (replace YOUR-USERNAME):

✅ **Task Pane:**
```
https://YOUR-USERNAME.github.io/pattern-maker-office-addin/src/taskpane/taskpane.html
```

✅ **Commands:**
```
https://YOUR-USERNAME.github.io/pattern-maker-office-addin/src/commands/commands.html
```

✅ **Manifest:**
```
https://YOUR-USERNAME.github.io/pattern-maker-office-addin/manifest.xml
```

**All should load without errors!** ✨

---

### Step 5: Update Manifest URLs (5 minutes)

Now update `manifest.xml` with your GitHub Pages URL.

**Find and replace ALL instances of `https://localhost:3000` with:**
```
https://YOUR-USERNAME.github.io/pattern-maker-office-addin
```

#### URLs to Update:

1. **Icon URLs:**
```xml
<IconUrl DefaultValue="https://YOUR-USERNAME.github.io/pattern-maker-office-addin/assets/icon-32.png"/>
<HighResolutionIconUrl DefaultValue="https://YOUR-USERNAME.github.io/pattern-maker-office-addin/assets/icon-64.png"/>
```

2. **Default Source Location:**
```xml
<SourceLocation DefaultValue="https://YOUR-USERNAME.github.io/pattern-maker-office-addin/src/taskpane/taskpane.html"/>
```

3. **App Domains:**
```xml
<AppDomains>
  <AppDomain>https://YOUR-USERNAME.github.io</AppDomain>
</AppDomains>
```

4. **Resources Section:**
```xml
<bt:Images>
  <bt:Image id="Icon.16x16" DefaultValue="https://YOUR-USERNAME.github.io/pattern-maker-office-addin/assets/icon-16.png"/>
  <bt:Image id="Icon.32x32" DefaultValue="https://YOUR-USERNAME.github.io/pattern-maker-office-addin/assets/icon-32.png"/>
  <bt:Image id="Icon.80x80" DefaultValue="https://YOUR-USERNAME.github.io/pattern-maker-office-addin/assets/icon-80.png"/>
</bt:Images>
<bt:Urls>
  <bt:Url id="Commands.Url" DefaultValue="https://YOUR-USERNAME.github.io/pattern-maker-office-addin/src/commands/commands.html"/>
  <bt:Url id="Taskpane.Url" DefaultValue="https://YOUR-USERNAME.github.io/pattern-maker-office-addin/src/taskpane/taskpane.html"/>
</bt:Urls>
```

---

### Step 6: Commit and Push Updated Manifest (2 minutes)

```powershell
# Add the updated manifest
git add manifest.xml

# Commit changes
git commit -m "Update manifest URLs for GitHub Pages deployment"

# Push to GitHub
git push
```

**Wait 1-2 minutes** for GitHub Pages to redeploy.

---

### Step 7: Test Production Add-in! (5 minutes)

1. **Download your updated manifest:**
   - Go to: `https://YOUR-USERNAME.github.io/pattern-maker-office-addin/manifest.xml`
   - Right-click → Save As → `manifest.xml`

2. **Open PowerPoint**

3. **Uninstall dev version** (if sideloaded):
   - Insert → My Add-ins → My Add-ins → Right-click → Remove

4. **Sideload production manifest:**
   - Insert → My Add-ins → Upload My Add-in
   - Select the downloaded `manifest.xml`

5. **Test the add-in:**
   - Create a shape
   - Click Pattern Maker tab
   - Click Create Pattern
   - Generate a pattern!

**If it works: Congratulations! Your add-in is live! 🎉**

---

## 🔄 Making Updates

### When you make changes:

```powershell
# Make your code changes
# Edit taskpane.html, taskpane.js, taskpane.css, etc.

# Stage changes
git add .

# Commit
git commit -m "Description of changes"

# Push to GitHub
git push

# Wait 1-2 minutes for automatic redeployment
```

**Users will get updates automatically!** 🚀

---

## 📱 Your Live URLs

After deployment, your add-in URLs will be:

**Production Manifest:**
```
https://YOUR-USERNAME.github.io/pattern-maker-office-addin/manifest.xml
```

**Task Pane:**
```
https://YOUR-USERNAME.github.io/pattern-maker-office-addin/src/taskpane/taskpane.html
```

**Repository:**
```
https://github.com/YOUR-USERNAME/pattern-maker-office-addin
```

---

## ✅ Deployment Checklist

- [ ] Created GitHub account
- [ ] Created repository on GitHub
- [ ] Pushed code to GitHub
- [ ] Enabled GitHub Pages
- [ ] Verified URLs load in browser
- [ ] Updated manifest.xml with GitHub Pages URLs
- [ ] Committed and pushed updated manifest
- [ ] Downloaded production manifest.xml
- [ ] Tested in PowerPoint
- [ ] Add-in works from GitHub Pages!

---

## 🎯 Next Steps After GitHub Deployment

### Option 1: Share with Others
- Send them the manifest.xml file
- They sideload it (Insert → Upload My Add-in)
- They get your add-in from GitHub Pages!

### Option 2: Custom Domain (Optional)
If you have your own website:
- Point custom domain to GitHub Pages
- Update manifest URLs to your domain
- More professional appearance

### Option 3: Submit to AppSource
- After testing thoroughly
- Follow DEPLOYMENT_GUIDE.md
- Submit for Microsoft certification
- Publish globally!

---

## 🔒 Security Notes

### ✅ GitHub Pages is HTTPS by default
- Required for Office Add-ins
- No SSL certificate needed
- Secure by default

### ✅ Free for public repositories
- Unlimited bandwidth (fair use)
- Automatic deployments
- CDN-backed (fast globally)

---

## 🐛 Troubleshooting

### Issue: "404 Not Found" on GitHub Pages
**Solution:**
- Wait 2-3 minutes after enabling Pages
- Check branch is set to `main`
- Verify folder is set to `/ (root)`
- Check GitHub Actions tab for build status

### Issue: Add-in doesn't load
**Solution:**
- Open browser console (F12) for errors
- Verify all manifest URLs are updated
- Test URLs directly in browser
- Ensure they all return HTTPS (not HTTP)

### Issue: "Manifest validation failed"
**Solution:**
- Run: `npm run validate`
- Check all URLs are absolute (start with https://)
- Ensure no localhost URLs remain
- Verify XML syntax

### Issue: Changes not updating
**Solution:**
- Clear Office cache
- Wait 2-3 minutes after pushing
- Check GitHub Actions for deployment status
- Hard refresh browser (Ctrl+Shift+R)

---

## 📊 GitHub Pages Limits

**Free tier includes:**
- ✅ 1 GB storage
- ✅ 100 GB bandwidth/month
- ✅ 10 builds/hour
- ✅ HTTPS included
- ✅ Custom domain support

**More than enough for an Office Add-in!**

---

## 💡 Pro Tips

1. **Use GitHub Issues** for bug tracking
2. **Enable GitHub Actions** for automated testing
3. **Create releases** for version tracking
4. **Add README.md** to repository root
5. **Use branches** for development (main = production)
6. **Tag releases:** `git tag v1.0.0`

---

## 📞 Need Help?

**GitHub Pages Documentation:**
https://docs.github.com/en/pages

**GitHub Desktop Help:**
https://docs.github.com/en/desktop

**Office Add-in HTTPS Requirements:**
https://docs.microsoft.com/en-us/office/dev/add-ins/concepts/add-in-development-best-practices#use-https

---

## 🎉 Congratulations!

Your Pattern Maker Office Add-in is now:
- ✅ Hosted on GitHub Pages (FREE!)
- ✅ Served over HTTPS (secure)
- ✅ Accessible worldwide
- ✅ Automatically deployed on commits
- ✅ Ready for distribution!

**Next:** Test thoroughly, then submit to Microsoft AppSource! 🚀

---

© 2026 SOFT AND TECH SOLUTIONS

**Happy deploying! ✨**
