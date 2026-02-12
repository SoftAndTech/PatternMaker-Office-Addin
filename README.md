# Pattern Maker - Office Add-in for PowerPoint

> Create beautiful geometric patterns with any shape in PowerPoint

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE.txt)
[![Platform](https://img.shields.io/badge/Platform-Office%20365-blue.svg)](https://www.office.com/)
[![PowerPoint](https://img.shields.io/badge/PowerPoint-Windows%20%7C%20Mac%20%7C%20Web-orange.svg)](https://www.microsoft.com/en-us/microsoft-365/powerpoint)

---

## ✨ Features

Transform any PowerPoint shape into stunning geometric patterns with just a few clicks!

### 🎨 5 Professional Pattern Types

- **🔵 Circle Pattern** - Arrange shapes in perfect circles using polar coordinates
- **⬜ Square Pattern** - Create customizable grid layouts
- **➡️ Line Pattern** - Generate horizontal or vertical line arrangements
- **🔴 Oval Pattern** - Build elliptical patterns with independent X/Y radii
- **❤️ Heart Pattern** - Design heart-shaped patterns using parametric equations

### 🚀 Key Benefits

- ✅ **Cross-platform** - Works on Windows, Mac, Web, and Mobile
- ✅ **Easy to use** - Intuitive interface, no coding required
- ✅ **Professional results** - Create complex patterns in seconds
- ✅ **Customizable** - Adjust parameters for countless variations
- ✅ **Time-saving** - Automate what would take hours manually

---

## 📸 Screenshots

### Beautiful Modern UI
![Pattern Maker Interface](https://via.placeholder.com/600x400/667eea/ffffff?text=Pattern+Maker+UI)

### Pattern Examples
![Pattern Examples](https://via.placeholder.com/600x300/764ba2/ffffff?text=Circle+Square+Heart+Patterns)

---

## 🚀 Quick Start

### Installation

1. **Open PowerPoint** (Desktop, Web, or Mac)
2. **Insert → My Add-ins → Upload My Add-in**
3. **Upload** the `manifest.xml` file
4. **Done!** Pattern Maker tab appears in your ribbon

### Usage

1. **Create a shape** in PowerPoint (any shape!)
2. **Select the shape**
3. **Click "Pattern Maker"** tab in ribbon
4. **Click "Create Pattern"** button
5. **Choose pattern type** and configure parameters
6. **Click "Generate Pattern"** 🎉

---

## 💻 Development

### Prerequisites

- Node.js (v14 or later)
- PowerPoint (Desktop, Web, or Mac)
- Code editor (VS Code recommended)

### Local Development

```bash
# Clone repository
git clone https://github.com/YOUR-USERNAME/pattern-maker-office-addin.git
cd pattern-maker-office-addin

# Install dependencies
npm install

# Start development server
npm run serve

# Sideload manifest.xml in PowerPoint
```

### Project Structure

```
pattern-maker-office-addin/
├── manifest.xml                 # Add-in definition
├── package.json                # Dependencies
├── src/
│   ├── taskpane/
│   │   ├── taskpane.html       # UI interface
│   │   ├── taskpane.css        # Styling
│   │   └── taskpane.js         # Pattern logic
│   └── commands/
│       ├── commands.html       # Ribbon commands
│       └── commands.js         # Command handlers
└── assets/                     # Icons and images
```

---

## 📚 Documentation

- **[Quick Start Guide](QUICK_START.md)** - Get started in 10 minutes
- **[GitHub Deployment](GITHUB_DEPLOYMENT.md)** - Deploy to GitHub Pages
- **[Full Documentation](README.md)** - Complete guide
- **[Deployment Guide](DEPLOYMENT_GUIDE.md)** - Publish to AppSource

---

## 🎯 Use Cases

### Business & Professional
- Timeline diagrams
- Process flowcharts
- Organization charts
- Data visualization backgrounds

### Education
- Solar system models
- Atomic structure diagrams
- Number patterns
- Geometry demonstrations

### Creative Design
- Decorative borders
- Mandala designs
- Background patterns
- Icon arrangements

### Presentations
- Progress indicators
- Icon grids
- Comparison charts
- Visual metaphors

---

## 🛠️ Technologies Used

- **Office.js** - Microsoft Office Add-ins platform
- **JavaScript** - Pattern generation algorithms
- **HTML/CSS** - Modern, responsive UI
- **PowerPoint API** - Shape manipulation

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Development Workflow

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 Roadmap

### Version 1.1 (Coming Soon)
- [ ] Spiral pattern type
- [ ] Star pattern (3-12 points)
- [ ] Polygon patterns
- [ ] Pattern preview feature

### Version 1.2 (Future)
- [ ] Shape rotation options
- [ ] Color gradient variations
- [ ] Size variation options
- [ ] Save/load pattern presets

### Version 2.0 (Vision)
- [ ] Custom path following
- [ ] AI-powered pattern suggestions
- [ ] Animation support
- [ ] Export as SVG

---

## 📜 License

This project is licensed under the MIT License - see the [LICENSE.txt](LICENSE.txt) file for details.

---

## 👨‍💻 Author

**SOFT AND TECH SOLUTIONS**

- Website: https://www.softandtech.co
- GitHub: [@YOUR-USERNAME](https://github.com/YOUR-USERNAME)

---

## 🙏 Acknowledgments

- Microsoft Office Add-ins team for excellent documentation
- PowerPoint API for shape manipulation capabilities
- The open-source community for inspiration

---

## 📊 Stats

- **Patterns:** 5 types
- **Platforms:** 4 (Windows, Mac, Web, Mobile)
- **Parameters:** 10+ customizable options
- **Lines of Code:** 1,500+

---

## 💬 Support

- **Documentation:** See docs folder
- **Issues:** [GitHub Issues](https://github.com/YOUR-USERNAME/pattern-maker-office-addin/issues)
- **Discussions:** [GitHub Discussions](https://github.com/YOUR-USERNAME/pattern-maker-office-addin/discussions)

---

## ⭐ Star This Repository

If you find Pattern Maker useful, please give it a star! It helps others discover the project.

---

## 🎉 Try It Now!

Download the manifest.xml and start creating beautiful patterns in PowerPoint today!

**[Download Manifest](manifest.xml)** | **[View Documentation](README.md)** | **[Report Issue](https://github.com/YOUR-USERNAME/pattern-maker-office-addin/issues)**

---

<div align="center">

**Made with ❤️ for the PowerPoint community**

© 2026 SOFT AND TECH SOLUTIONS

</div>
