# Pattern Maker - Modern Office Add-in

**Version:** 1.0.0  
**Developer:** SOFT AND TECH SOLUTIONS  
**Platform:** Microsoft PowerPoint (Windows, Mac, Web, Mobile)

---

## 🚀 Overview

This is the **modern Office Add-in version** of Pattern Maker, built with Office.js for maximum compatibility and ease of distribution. Unlike the VBA version, this add-in can be **published to Microsoft AppSource** and installed with 1-click by users.

---

## ✨ Key Advantages Over VBA Version

| Feature | VBA Version | Modern Add-in (This) |
|---------|------------|---------------------|
| **Installation** | Manual (RibbonX Editor) | 1-click from Office |
| **Distribution** | Share .pptm files | Microsoft AppSource |
| **Platform Support** | Windows only | Windows, Mac, Web, Mobile |
| **Updates** | Manual re-import | Automatic |
| **Security** | Macro warnings | Sandboxed, secure |
| **User Experience** | Multiple setup steps | Install and use |

---

## 📦 Project Structure

```
PatternMaker-Office-Addin/
│
├── manifest.xml           # Add-in definition and metadata
├── package.json          # Node.js dependencies
│
├── src/
│   ├── taskpane/
│   │   ├── taskpane.html    # Main UI (task pane)
│   │   ├── taskpane.css     # Modern styling
│   │   └── taskpane.js      # Pattern generation logic
│   │
│   └── commands/
│       ├── commands.html    # Ribbon button functions
│       └── commands.js      # Command handlers
│
├── assets/
│   ├── icon-16.png       # Icon 16x16
│   ├── icon-32.png       # Icon 32x32
│   ├── icon-64.png       # Icon 64x64
│   └── icon-80.png       # Icon 80x80
│
└── README.md             # This file
```

---

## 🛠️ Development Setup

### Prerequisites

1. **Node.js** (v14 or later)
   - Download from: https://nodejs.org/

2. **PowerPoint** (Desktop, Web, or Mac)

3. **Code Editor** (VS Code recommended)

### Installation Steps

1. **Install dependencies:**
   ```powershell
   cd PatternMaker-Office-Addin
   npm install
   ```

2. **Create icon files:**
   - Place PNG icons in the `assets/` folder:
     - icon-16.png (16x16 pixels)
     - icon-32.png (32x32 pixels)
     - icon-64.png (64x64 pixels)
     - icon-80.png (80x80 pixels)

3. **Start development server:**
   ```powershell
   npm run serve
   ```
   This starts a local server at `http://localhost:3000`

4. **Sideload the add-in:**
   - **Windows/Mac Desktop:** 
     - Open PowerPoint
     - Go to Insert → My Add-ins → Upload My Add-in
     - Select `manifest.xml`
   
   - **Web:**
     - Go to https://www.office.com/launch/powerpoint
     - Insert → Office Add-ins → Upload My Add-in
     - Select `manifest.xml`

---

## 🚀 Testing Locally

1. **Start the server:**
   ```powershell
   npm run serve
   ```

2. **Sideload the manifest** (see above)

3. **Test the add-in:**
   - Create a shape in PowerPoint
   - Click "Pattern Maker" tab in ribbon
   - Click "Create Pattern"
   - Configure and generate!

---

## 📝 Features Implemented

### Pattern Types:
- ✅ **Circle Pattern** - Circular arrangements using polar coordinates
- ✅ **Square Pattern** - Grid layouts with configurable spacing
- ✅ **Line Pattern** - Horizontal or vertical lines
- ✅ **Oval Pattern** - Elliptical patterns with independent radii
- ✅ **Heart Pattern** - Heart-shaped designs using parametric equations

### UI Features:
- ✅ Modern, responsive task pane interface
- ✅ Real-time shape selection detection
- ✅ Dynamic parameter forms based on pattern type
- ✅ Input validation
- ✅ Success/error status messages
- ✅ Beautiful gradient design
- ✅ Loading states
- ✅ Help system

### Technical Features:
- ✅ Office.js API integration
- ✅ PowerPoint shape manipulation
- ✅ Error handling
- ✅ Cross-platform compatibility
- ✅ No external dependencies (vanilla JS)

---

## 🌐 Deployment Options

### Option 1: Microsoft AppSource (Recommended)

**Benefits:**
- Global distribution
- Discovered by millions of Office users
- Automatic updates
- Trust and credibility

**Steps:**
1. **Prepare for production:**
   - Update manifest with production URLs
   - Generate unique GUID for add-in ID
   - Create marketing assets (screenshots, videos)
   - Write detailed description

2. **Host the add-in:**
   - Deploy to Azure Web Apps, GitHub Pages, or any HTTPS server
   - Update manifest URLs to production URLs
   - Ensure SSL/HTTPS is enabled

3. **Submit to Partner Center:**
   - Create Microsoft Partner account
   - Submit add-in for validation
   - Wait for approval (typically 1-2 weeks)
   - Published!

**Resources:**
- [Partner Center](https://partner.microsoft.com/)
- [Submission Guidelines](https://docs.microsoft.com/en-us/office/dev/store/submit-to-appsource-via-partner-center)

### Option 2: Centralized Deployment (Enterprise)

For Office 365 organizations:
- Admin deploys to entire organization
- Users see add-in automatically
- No individual installation needed

**Steps:**
- Admin uploads manifest to Microsoft 365 Admin Center
- Assigns to users/groups
- Add-in appears automatically

### Option 3: SharePoint Catalog (Organization)

For on-premises or SharePoint-based distribution:
- Upload manifest to SharePoint App Catalog
- Users in organization can install
- Good for internal tools

### Option 4: Direct Sideloading (Development/Testing)

For testing or small-scale distribution:
- Share manifest.xml file
- Users manually sideload
- Good for testing before public release

---

## 🔧 Customization

### Updating Manifest

Key sections to customize:

```xml
<!-- Change Add-in ID (generate unique GUID) -->
<Id>YOUR-UNIQUE-GUID-HERE</Id>

<!-- Update URLs to your hosting -->
<IconUrl DefaultValue="https://yourdomain.com/assets/icon-32.png"/>
<SourceLocation DefaultValue="https://yourdomain.com/taskpane.html"/>

<!-- Update provider info -->
<ProviderName>Your Company Name</ProviderName>
<SupportUrl DefaultValue="https://yoursupport.com"/>
```

### Styling

Edit `src/taskpane/taskpane.css` to customize:
- Colors and gradients
- Font families
- Button styles
- Layout and spacing

### Adding New Patterns

1. Add new option to select in `taskpane.html`:
   ```html
   <option value="newpattern">New Pattern</option>
   ```

2. Create parameter section in `taskpane.html`

3. Add pattern function in `taskpane.js`:
   ```javascript
   async function createNewPattern(numberOfCopies) {
       // Your pattern logic using Office.js
   }
   ```

4. Update switch statement in `generatePattern()`

---

## 📚 Office.js API Reference

Key APIs used:

- **PowerPoint.run()** - Execute operations
- **context.presentation.getSelectedShapes()** - Get selected shapes
- **shape.duplicate()** - Duplicate shapes
- **shape.left/top** - Position shapes
- **context.sync()** - Synchronize with PowerPoint

**Documentation:**
https://docs.microsoft.com/en-us/javascript/api/powerpoint

---

## 🐛 Troubleshooting

### Add-in doesn't load
- Ensure server is running (`npm run serve`)
- Check manifest URLs match server address
- Verify localhost:3000 is accessible
- Try clearing Office cache

### Patterns don't generate
- Open browser console (F12) for errors
- Verify a shape is selected
- Check parameter values are valid
- Ensure Office.js is loaded

### Manifest validation errors
- Run: `npm run validate`
- Check XML syntax
- Verify all URLs are HTTPS (except localhost)
- Ensure icon files exist

---

## 🔐 Security & Privacy

- ✅ Runs in sandboxed environment
- ✅ No data collection
- ✅ No external API calls
- ✅ All processing is local
- ✅ ReadWriteDocument permission only
- ✅ No internet required (after loading)

---

## 📊 Browser Compatibility

- ✅ Chrome/Edge (recommended)
- ✅ Firefox
- ✅ Safari (Mac)
- ✅ Mobile browsers (iOS, Android)

---

## 🎯 Next Steps

1. **Test locally** - Install dependencies and run `npm run serve`
2. **Create icons** - Design professional icons for assets folder
3. **Host online** - Deploy to Azure, GitHub Pages, or web server
4. **Update manifest** - Change URLs from localhost to production
5. **Submit to AppSource** - Publish for global distribution!

---

## 📞 Support & Resources

**Office Add-ins Documentation:**
https://docs.microsoft.com/en-us/office/dev/add-ins/

**PowerPoint API Reference:**
https://docs.microsoft.com/en-us/javascript/api/powerpoint

**Sample Add-ins:**
https://github.com/OfficeDev/Office-Add-in-samples

**Community:**
- Stack Overflow: [office-js tag]
- Microsoft Q&A: Office Add-ins

---

## 📜 License

© 2026 SOFT AND TECH SOLUTIONS. All rights reserved.

---

## 🎉 Congratulations!

You now have a **modern, cross-platform Office Add-in** ready for global distribution!

**Happy Coding! 🚀✨**
