/* global Office */

// Initialize Office.js
Office.onReady((info) => {
    if (info.host === Office.HostType.PowerPoint) {
        console.log('Pattern Maker initialized');
        setupEventListeners();
        updateShapeInfo();
    }
});

/* ===== Event Listeners ===== */
function setupEventListeners() {
    // Pattern type change
    document.getElementById('patternType').addEventListener('change', handlePatternTypeChange);
    
    // Generate button
    document.getElementById('generateBtn').addEventListener('click', generatePattern);
    
    // Refresh button
    document.getElementById('refreshBtn').addEventListener('click', updateShapeInfo);
    
    // Help button
    document.getElementById('helpBtn').addEventListener('click', showHelp);
}

/* ===== Pattern Type Handler ===== */
function handlePatternTypeChange() {
    const patternType = document.getElementById('patternType').value;
    
    // Hide all parameter sections
    document.getElementById('circleParams').style.display = 'none';
    document.getElementById('squareParams').style.display = 'none';
    document.getElementById('lineParams').style.display = 'none';
    document.getElementById('ovalParams').style.display = 'none';
    document.getElementById('heartParams').style.display = 'none';
    
    // Show relevant parameter section
    switch(patternType) {
        case 'circle':
            document.getElementById('circleParams').style.display = 'block';
            break;
        case 'square':
            document.getElementById('squareParams').style.display = 'block';
            break;
        case 'line':
            document.getElementById('lineParams').style.display = 'block';
            break;
        case 'oval':
            document.getElementById('ovalParams').style.display = 'block';
            break;
        case 'heart':
            document.getElementById('heartParams').style.display = 'block';
            break;
    }
}

/* ===== Update Shape Info ===== */
async function updateShapeInfo() {
    try {
        await PowerPoint.run(async (context) => {
            const shapes = context.presentation.getSelectedShapes();
            const shapeCount = shapes.getCount();
            
            await context.sync();
            
            if (shapeCount.value > 0) {
                shapes.load('items');
                await context.sync();
                
                const shapeName = shapes.items[0].name || 'Selected Shape';
                document.getElementById('shapeName').textContent = shapeName;
                document.getElementById('shapeInfo').style.borderLeftColor = '#28a745';
            } else {
                document.getElementById('shapeName').textContent = 'No shape selected';
                document.getElementById('shapeInfo').style.borderLeftColor = '#dc3545';
            }
        });
    } catch (error) {
        console.error('Error updating shape info:', error);
    }
}

/* ===== Main Pattern Generation ===== */
async function generatePattern() {
    // Get button and disable it
    const btn = document.getElementById('generateBtn');
    btn.disabled = true;
    btn.classList.add('loading');
    
    // Hide previous status
    hideStatus();
    
    try {
        // Get parameters
        const patternType = document.getElementById('patternType').value;
        const numberOfCopies = parseInt(document.getElementById('copies').value);
        
        // Validate
        if (numberOfCopies < 1 || numberOfCopies > 200) {
            showStatus('Please enter a valid number of copies (1-200)', 'error');
            return;
        }
        
        // Call appropriate pattern function
        switch(patternType) {
            case 'circle':
                await createCirclePattern(numberOfCopies);
                break;
            case 'square':
                await createSquarePattern(numberOfCopies);
                break;
            case 'line':
                await createLinePattern(numberOfCopies);
                break;
            case 'oval':
                await createOvalPattern(numberOfCopies);
                break;
            case 'heart':
                await createHeartPattern(numberOfCopies);
                break;
        }
        
        showStatus(`Pattern created successfully with ${numberOfCopies} shapes!`, 'success');
        
    } catch (error) {
        console.error('Error generating pattern:', error);
        showStatus('Error: ' + error.message, 'error');
    } finally {
        btn.disabled = false;
        btn.classList.remove('loading');
    }
}

/* ===== Circle Pattern ===== */
async function createCirclePattern(numberOfCopies) {
    const radius = parseFloat(document.getElementById('radius').value);
    
    if (radius <= 0) {
        throw new Error('Radius must be greater than 0');
    }
    
    await PowerPoint.run(async (context) => {
        const shapes = context.presentation.getSelectedShapes();
        const shapeCount = shapes.getCount();
        
        await context.sync();
        
        if (shapeCount.value === 0) {
            throw new Error('Please select a shape first!');
        }
        
        shapes.load('items');
        await context.sync();
        
        const baseShape = shapes.items[0];
        baseShape.load(['left', 'top', 'width', 'height']);
        await context.sync();
        
        // Calculate center
        const centerX = baseShape.left + baseShape.width / 2;
        const centerY = baseShape.top + baseShape.height / 2;
        
        const angleIncrement = 360 / numberOfCopies;
        
        // Create copies
        for (let i = 1; i <= numberOfCopies; i++) {
            const angle = (i - 1) * angleIncrement;
            const angleRad = angle * Math.PI / 180;
            
            // Calculate position
            const x = centerX + radius * Math.cos(angleRad) - baseShape.width / 2;
            const y = centerY + radius * Math.sin(angleRad) - baseShape.height / 2;
            
            // Duplicate shape
            const newShape = baseShape.duplicate();
            newShape.left = x;
            newShape.top = y;
        }
        
        await context.sync();
    });
}

/* ===== Square Pattern ===== */
async function createSquarePattern(numberOfCopies) {
    const rows = parseInt(document.getElementById('rows').value);
    const cols = parseInt(document.getElementById('cols').value);
    const spacingH = parseFloat(document.getElementById('spacingH').value);
    const spacingV = parseFloat(document.getElementById('spacingV').value);
    
    if (rows < 1 || cols < 1) {
        throw new Error('Rows and columns must be at least 1');
    }
    
    await PowerPoint.run(async (context) => {
        const shapes = context.presentation.getSelectedShapes();
        const shapeCount = shapes.getCount();
        
        await context.sync();
        
        if (shapeCount.value === 0) {
            throw new Error('Please select a shape first!');
        }
        
        shapes.load('items');
        await context.sync();
        
        const baseShape = shapes.items[0];
        baseShape.load(['left', 'top', 'width', 'height']);
        await context.sync();
        
        const startX = baseShape.left;
        const startY = baseShape.top;
        
        let count = 0;
        
        // Create grid
        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < cols; col++) {
                if (count >= numberOfCopies) break;
                
                // Skip the original shape position
                if (row === 0 && col === 0) continue;
                
                const x = startX + col * (baseShape.width + spacingH);
                const y = startY + row * (baseShape.height + spacingV);
                
                const newShape = baseShape.duplicate();
                newShape.left = x;
                newShape.top = y;
                
                count++;
            }
            if (count >= numberOfCopies) break;
        }
        
        await context.sync();
    });
}

/* ===== Line Pattern ===== */
async function createLinePattern(numberOfCopies) {
    const spacing = parseFloat(document.getElementById('lineSpacing').value);
    const orientation = document.querySelector('input[name="orientation"]:checked').value;
    const isHorizontal = orientation === 'horizontal';
    
    await PowerPoint.run(async (context) => {
        const shapes = context.presentation.getSelectedShapes();
        const shapeCount = shapes.getCount();
        
        await context.sync();
        
        if (shapeCount.value === 0) {
            throw new Error('Please select a shape first!');
        }
        
        shapes.load('items');
        await context.sync();
        
        const baseShape = shapes.items[0];
        baseShape.load(['left', 'top', 'width', 'height']);
        await context.sync();
        
        const startX = baseShape.left;
        const startY = baseShape.top;
        
        // Create copies
        for (let i = 1; i <= numberOfCopies; i++) {
            const newShape = baseShape.duplicate();
            
            if (isHorizontal) {
                newShape.left = startX + i * (baseShape.width + spacing);
                newShape.top = startY;
            } else {
                newShape.left = startX;
                newShape.top = startY + i * (baseShape.height + spacing);
            }
        }
        
        await context.sync();
    });
}

/* ===== Oval Pattern ===== */
async function createOvalPattern(numberOfCopies) {
    const radiusX = parseFloat(document.getElementById('radiusX').value);
    const radiusY = parseFloat(document.getElementById('radiusY').value);
    
    if (radiusX <= 0 || radiusY <= 0) {
        throw new Error('Radii must be greater than 0');
    }
    
    await PowerPoint.run(async (context) => {
        const shapes = context.presentation.getSelectedShapes();
        const shapeCount = shapes.getCount();
        
        await context.sync();
        
        if (shapeCount.value === 0) {
            throw new Error('Please select a shape first!');
        }
        
        shapes.load('items');
        await context.sync();
        
        const baseShape = shapes.items[0];
        baseShape.load(['left', 'top', 'width', 'height']);
        await context.sync();
        
        // Calculate center
        const centerX = baseShape.left + baseShape.width / 2;
        const centerY = baseShape.top + baseShape.height / 2;
        
        const angleIncrement = 360 / numberOfCopies;
        
        // Create copies
        for (let i = 1; i <= numberOfCopies; i++) {
            const angle = (i - 1) * angleIncrement;
            const angleRad = angle * Math.PI / 180;
            
            // Calculate position
            const x = centerX + radiusX * Math.cos(angleRad) - baseShape.width / 2;
            const y = centerY + radiusY * Math.sin(angleRad) - baseShape.height / 2;
            
            // Duplicate shape
            const newShape = baseShape.duplicate();
            newShape.left = x;
            newShape.top = y;
        }
        
        await context.sync();
    });
}

/* ===== Heart Pattern ===== */
async function createHeartPattern(numberOfCopies) {
    const heartSize = parseFloat(document.getElementById('heartSize').value);
    
    if (heartSize <= 0) {
        throw new Error('Heart size must be greater than 0');
    }
    
    await PowerPoint.run(async (context) => {
        const shapes = context.presentation.getSelectedShapes();
        const shapeCount = shapes.getCount();
        
        await context.sync();
        
        if (shapeCount.value === 0) {
            throw new Error('Please select a shape first!');
        }
        
        shapes.load('items');
        await context.sync();
        
        const baseShape = shapes.items[0];
        baseShape.load(['left', 'top', 'width', 'height']);
        await context.sync();
        
        // Calculate center
        const centerX = baseShape.left + baseShape.width / 2;
        const centerY = baseShape.top + baseShape.height / 2;
        
        // Create copies
        for (let i = 1; i <= numberOfCopies; i++) {
            const t = (i - 1) * 2 * Math.PI / numberOfCopies;
            
            // Heart curve equations
            const x = heartSize * 16 * Math.pow(Math.sin(t), 3);
            const y = -heartSize * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
            
            // Duplicate shape
            const newShape = baseShape.duplicate();
            newShape.left = centerX + x - baseShape.width / 2;
            newShape.top = centerY + y - baseShape.height / 2;
        }
        
        await context.sync();
    });
}

/* ===== Helper Functions ===== */
function showStatus(message, type = 'info') {
    const statusEl = document.getElementById('statusMessage');
    statusEl.textContent = message;
    statusEl.className = `status-message ${type}`;
    statusEl.style.display = 'block';
    
    // Auto-hide success messages after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            hideStatus();
        }, 5000);
    }
}

function hideStatus() {
    const statusEl = document.getElementById('statusMessage');
    statusEl.style.display = 'none';
}

function showHelp() {
    const helpText = `Pattern Maker Help

How to Use:
1. Create a shape in PowerPoint
2. Select the shape
3. Choose pattern type and parameters
4. Click "Generate Pattern"

Pattern Types:
• Circle: Arrange shapes in a circle
• Square: Create a grid layout
• Line: Horizontal or vertical line
• Oval: Elliptical arrangement
• Heart: Heart-shaped pattern

Tips:
• Start with 10-20 copies to test
• Use Ctrl+Z to undo
• Adjust parameters for different effects
• Group patterns after creation

Need more help? Visit our documentation!`;
    
    alert(helpText);
}
