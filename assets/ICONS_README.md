# Icon Assets Placeholder

## Required Icons

You need to create the following PNG icon files:

### 1. icon-16.png (16x16 pixels)
- Small icon for ribbon
- Simple, recognizable design
- Should work at tiny size

### 2. icon-32.png (32x32 pixels)
- Medium icon for ribbon
- More detail than16x16
- Standard recognition size

### 3. icon-64.png (64x64 pixels)
- High-resolution version
- For retina/high-DPI displays
- Sharp and clear

### 4. icon-80.png (80x80 pixels)
- Large ribbon icon
- Most detailed version
- Used in certain Office contexts

---

## Design Guidelines

### Style:
- **Simple & Clean** - Should be recognizable at small sizes
- **Professional** - Represents your brand
- **Unique** - Distinguishable from other add-ins
- **Consistent** - Same design across all sizes

### Color Scheme:
Suggested colors (matching the UI):
 - Primary: #667eea (blue-purple)
- Secondary: #764ba2 (purple)
- Accent: White or gradient

### Suggested Icon Concepts:

#### Option 1: Circle Pattern Icon
```
Small circles arranged in a circular pattern
Background: Gradient (blue to purple)
Circles: White or light color
```

#### Option 2: Grid Pattern Icon
```
Small squares in a grid
Background: Solid color (#667eea)
Grid: White lines
```

#### Option 3: Abstract "P" Letter Mark
```
Stylized "P" for Pattern
Incorporated into a geometric shape
Modern, minimalist design
```

---

## How to Create Icons

### Using Online Tools:
1. **Canva** (https://canva.com)
   - Free templates
   - Easy to use
   - Export as PNG

2. **Figma** (https://figma.com)
   - Professional design tool
   - Free plan available
   - Precise control

3. **Adobe Spark** (https://spark.adobe.com)
   - Quick icon creation
   - Templates available

### Using Desktop Software:
- **Adobe Illustrator** - Professional vector graphics
- **Photoshop** - Raster graphics
- **GIMP** - Free alternative to Photoshop
- **Inkscape** - Free vector graphics

---

## Export Settings

For each size:
- **Format:** PNG
- **Dimensions:** Exactly as specified (16x16, 32x32, etc.)
- **Background:** Transparent OR solid color
- **Color Mode:** RGB
- **Resolution:** 72 DPI minimum

---

## Quick Option: Text-Based Icons

If you need icons quickly for testing:

### Simple Circle Pattern (using code/tools):
1. Use an online icon generator
2. Search "circle pattern icon generator"
3. Export in required sizes

### Or use Emojis as placeholders:
- 🎨 (Palette)
- 🔵 (Blue circle)
- ⭕ (Hollow circle)
- 🎯 (Target)
- ✨ (Sparkles)

**Note:** Replace emoji placeholders with professional icons before production!

---

## Validation

After creating icons:
- ✅ All sizes present (16, 32, 64, 80)
- ✅ File names exact: icon-16.png, icon-32.png, etc.
- ✅ PNG format
- ✅ Transparent or solid background
- ✅ Centered design
- ✅ Visible at small sizes
- ✅ Professional appearance

---

## Recommended Dimensions Check

Test your icons:
1. View at actual size (100% zoom)
2. Icons should be clear and recognizable
3. No pixelation or blurriness
4. Consistent across sizes

---

## Where to Place Icons

Save all icon files in:
```
PatternMaker-Office-Addin/assets/
```

File structure:
```
assets/
├── icon-16.png
├── icon-32.png
├── icon-64.png
└── icon-80.png
```

---

## Testing Icons

After creating icons:
1. Place in `assets/` folder
2. Update manifest.xml with correct paths (already done)
3. Restart server: `npm run serve`
4. Sideload add-in
5. Check ribbon tab for icons

---

##Need Help?

### Icon Resources:
- **Icon finder:** (https://iconfinder.com)
- **Flaticon:** (https://flaticon.com)
- **Icons8:** (https://icons8.com)

### Design Inspiration:
- Check other Office Add-ins on AppSource
- Look at successful add-ins' icon designs
- Browse Dribbble for icon design trends

---

© 2026 SOFT AND TECH SOLUTIONS

**Create your icons and place them in this folder to complete the add-in!**
