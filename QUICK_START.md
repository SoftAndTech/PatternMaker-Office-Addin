# Pattern Maker - Quick Start Guide

**Get your Office Add-in running in 10 minutes!** ⚡

---

## 🎯 Goal

By the end of this guide, you'll have:
- ✅ Pattern Maker running locally
- ✅ Add-in loaded in PowerPoint
- ✅ Created your first pattern!

---

## ⚡ Quick Start (5 Steps)

### Step 1: Install Dependencies (2 min)

```powershell
# Navigate to project folder
cd PatternMaker-Office-Addin

# Install Node.js packages
npm install
```

**Don't have Node.js?** Download from: https://nodejs.org/

---

### Step 2: Start Development Server (30 sec)

```powershell
npm run serve
```

You should see:
```
Starting up http-server
Available on:
  http://127.0.0.1:3000
  http://localhost:3000
```

**Keep this running!** Don't close the terminal.

---

### Step 3: Open PowerPoint (30 sec)

- Open Microsoft PowerPoint (Desktop or Web)
- Create a new presentation
- Insert → Shapes → Circle (any shape)

---

### Step 4: Sideload the Add-in (2 min)

#### Windows/Mac Desktop:
1. Go to **Insert** tab
2. Click **My Add-ins** (or **Get Add-ins**)
3. Click **Upload My Add-in**
4. Browse to `manifest.xml` file
5. Click **Upload**

#### PowerPoint Web:
1. Go to https://www.office.com/launch/powerpoint
2. Insert → Office Add-ins
3. Upload My Add-in
4. Select `manifest.xml`

---

### Step 5: Use the Add-in! (2 min)

1. **Select your shape** (the circle you created)

2. **Click the new "Pattern Maker" tab** in ribbon

3. **Click "Create Pattern"** button
   - Task pane opens on the right

4. **Configure pattern:**
   - Pattern Type: Circle
   - Number of Copies: 12
   - Radius: 200

5. **Click "Generate Pattern"** 🎉

**You did it!** You should see 12 circles arranged in a perfect circle!

---

## 🎨 Try Different Patterns

### Timeline (Line Pattern):
```
1. Create a rectangle
2. Select it
3. Pattern Type: Line
4. Copies: 10
5. Orientation: Horizontal
6. Generate!
```

### Grid (Square Pattern):
```
1. Create a small square
2. Select it
3. Pattern Type: Square
4. Rows: 5, Columns: 5
5. Spacing: 20 (both)
6. Generate!
```

### Heart Design:
```
1. Create a star
2. Select it
3. Pattern Type: Heart
4. Copies: 40
5. Heart Size: 5
6. Generate!
```

---

## 🔧 Troubleshooting

### "Add-in won't load"
**Fix:** 
- Ensure server is running (`npm run serve`)
- Check that you see "http://localhost:3000" in terminal
- Try refreshing PowerPoint

### "No shape selected" error
**Fix:**
- Click on a shape to select it
- Make sure it's not a text box or placeholder
- Click "Refresh" button in task pane

### "Pattern doesn't appear"
**Fix:**
- Check the console for errors (F12 in browser/PowerPoint)
- Verify parameter values are reasonable
- Try with fewer copies first (10 instead of 100)

### Server won't start
**Fix:**
- Make sure Node.js is installed: `node --version`
- Run `npm install` again
- Check if port 3000 is available
- Try `npm run serve` again

---

## 📱 Next Steps

### Customize the UI:
- Edit `src/taskpane/taskpane.css` to change colors
- Modify `src/taskpane/taskpane.html` for layout changes

### Add New Patterns:
- Add pattern function in `src/taskpane/taskpane.js`
- Update HTML to add new option
- Follow existing pattern structure

### Deploy to Production:
- See `DEPLOYMENT_GUIDE.md` for full instructions
- Host onAzure, GitHub Pages, or your server
- Submit to Microsoft AppSource!

---

## 💡 Pro Tips

1. **Use Ctrl+Z** to undo patterns you don't like
2. **Start small** - Test with 10-20 copies before going bigger
3. **Group shapes** after creating pattern (Ctrl+G)
4. **Save often** - Patterns are just shapes, save your work!
5. **Experiment** - Try different combinations!

---

## 🎓 Learn More

**Documentation:**
- `README.md` - Complete project documentation
- `DEPLOYMENT_GUIDE.md` - How to publish to AppSource
- Office.js Docs - https://docs.microsoft.com/en-us/office/dev/add-ins/

**Get Help:**
- Check the browser console (F12) for errors
- Review Office.js documentation
- Ask on Stack Overflow with tag `office-js`

---

## ✅ Quick Reference

### Start Server:
```powershell
npm run serve
```

### Validate Manifest:
```powershell
npm run validate
```

### Stop Server:
```powershell
Ctrl + C (in terminal)
```

### Reload Add-in:
- Close and reopen PowerPoint task pane
- Or: File → Options → Trust Center → Clear Office Cache

---

## 🎉 You're All Set!

You now have a working Office Add-in development environment!

**Happy pattern making! 🎨✨**

---

## 📞 Need Help?

- Review the full README.md
- Check DEPLOYMENT_GUIDE.md for production setup
- Visit Office Add-ins documentation
- Contact SOFT AND TECH SOLUTIONS support

---

© 2026 SOFT AND TECH SOLUTIONS
