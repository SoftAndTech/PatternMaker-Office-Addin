/* global Office */

// Initialize Office.js
Office.onReady((info) => {
    if (info.host === Office.HostType.PowerPoint) {
        setupEventListeners();

        // Register selection change event
        Office.context.document.addHandlerAsync(
            Office.EventType.DocumentSelectionChanged,
            onSelectionChange
        );

        // Initial update
        updateShapeInfo();
    }
});

let isUpdating = false;
function onSelectionChange() {
    // Simple debounce/throttle to prevent double updates
    if (!isUpdating) {
        isUpdating = true;
        setTimeout(() => {
            updateShapeInfo().then(() => {
                isUpdating = false;
            });
        }, 500); // 500ms delay
    }
}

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
    switch (patternType) {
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

            const generateBtn = document.getElementById('generateBtn');
            const shapeNameEl = document.getElementById('shapeName');
            const shapeInfoEl = document.getElementById('shapeInfo');

            if (shapeCount.value > 0) {
                shapes.load('items');
                await context.sync();

                // Try to get name safely
                try {
                    const shape = shapes.items[0];
                    shape.load('name');
                    await context.sync();

                    shapeNameEl.textContent = shape.name || 'Selected Shape';
                } catch (e) {
                    console.warn("Could not load shape name:", e);
                    shapeNameEl.textContent = 'Shape Selected';
                }
                shapeInfoEl.style.borderLeftColor = '#28a745';

                // Enable button
                generateBtn.disabled = false;
                generateBtn.title = "Click to generate pattern";
            } else {
                shapeNameEl.textContent = 'No shape selected';
                shapeInfoEl.style.borderLeftColor = '#dc3545';

                // Disable button
                generateBtn.disabled = true;
                generateBtn.title = "Please select a shape first";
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
        switch (patternType) {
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

/* ===== Helper: Clone Shape ===== */
// Since .duplicate() doesn't exist in JS API, we manually create a new shape of the same type
function cloneShape(slide, baseShape, x, y) {
    // 1. Validate Shape Type
    let shapeType = baseShape.geometricShapeType;
    if (!shapeType || shapeType === "Mixed" || shapeType === "Unknown") {
        if (baseShape.name) {
            shapeType = getShapeTypeFromGuess(baseShape.name);
        } else {
            shapeType = PowerPoint.GeometricShapeType.rectangle;
        }
    }

    // 2. Create Shape
    let newShape;
    try {
        newShape = slide.shapes.addGeometricShape(shapeType);
    } catch (e) {
        // Fallback to Rectangle if specific type failed
        try {
            newShape = slide.shapes.addGeometricShape(PowerPoint.GeometricShapeType.rectangle);
        } catch (e2) {
            throw e2;
        }
    }

    // 3. Set Dimensions & Position
    try {
        newShape.width = baseShape.width;
        newShape.height = baseShape.height;
        newShape.left = x;
        newShape.top = y;
    } catch (e) {
        console.error("Failed to set dimensions/pos", e);
    }

    // 4. Copy Visual Properties

    // 1. Copy Fill
    if (baseShape.fill) {
        try {
            if (baseShape.fill.type === "Solid") {
                const color = baseShape.fill.color;
                if (color) newShape.fill.setSolidColor(color);
            }
        } catch (e) { console.warn("Fill copy error", e); }
    }

    // 2. Copy Line (Border) Properties
    if (baseShape.line && baseShape.line.visible) {
        try {
            newShape.line.visible = true;
            if (baseShape.line.color) newShape.line.color = baseShape.line.color;
            if (baseShape.line.weight) newShape.line.weight = baseShape.line.weight;
            if (baseShape.line.dashStyle) newShape.line.dashStyle = baseShape.line.dashStyle;
        } catch (e) { console.warn("Line copy error", e); }
    }

    return newShape;
}

function getShapeTypeFromGuess(name) {
    const n = name.toLowerCase();
    if (n.includes("oval") || n.includes("circle") || n.includes("ellipse")) return PowerPoint.GeometricShapeType.ellipse;
    if (n.includes("triangle")) return PowerPoint.GeometricShapeType.isoscelesTriangle;
    if (n.includes("rect") || n.includes("box")) return PowerPoint.GeometricShapeType.rectangle;
    if (n.includes("heart")) return PowerPoint.GeometricShapeType.heart;
    if (n.includes("star")) return PowerPoint.GeometricShapeType.star5Point;
    if (n.includes("pentagon")) return PowerPoint.GeometricShapeType.pentagon;
    if (n.includes("hexagon")) return PowerPoint.GeometricShapeType.hexagon;
    if (n.includes("octagon")) return PowerPoint.GeometricShapeType.octagon;
    if (n.includes("line")) return PowerPoint.GeometricShapeType.lineInverse; // Lines are tricky, often not GeometricShapes
    return PowerPoint.GeometricShapeType.rectangle;
}

/* ===== Circle Pattern ===== */
async function createCirclePattern(numberOfCopies) {
    const radius = parseFloat(document.getElementById('radius').value);

    if (radius <= 0) {
        throw new Error('Radius must be greater than 0');
    }

    await PowerPoint.run(async (context) => {
        // Get selected shape
        const shapes = context.presentation.getSelectedShapes();
        const slides = context.presentation.getSelectedSlides();

        if (shapes.getCount === 0) throw new Error('No shape selected');

        shapes.load('items');
        slides.load('items');
        await context.sync();

        const baseShape = shapes.items[0];
        const slide = slides.items[0];

        // Load properties needed for cloning
        baseShape.load(['left', 'top', 'width', 'height', 'geometricShapeType', 'type', 'name', 'fill', 'line']);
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

            // Clone
            cloneShape(slide, baseShape, x, y);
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

    if (rows < 1 || cols < 1) throw new Error('Rows and columns must be at least 1');

    await PowerPoint.run(async (context) => {
        const shapes = context.presentation.getSelectedShapes();
        const slides = context.presentation.getSelectedSlides();
        shapes.load('items');
        slides.load('items');
        await context.sync();

        const baseShape = shapes.items[0];
        const slide = slides.items[0];

        baseShape.load(['left', 'top', 'width', 'height', 'geometricShapeType', 'type', 'name', 'fill', 'line']);
        await context.sync();

        const startX = baseShape.left;
        const startY = baseShape.top;
        let count = 0;

        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < cols; col++) {
                if (count >= numberOfCopies) break;
                if (row === 0 && col === 0) continue; // Skip original

                const x = startX + col * (baseShape.width + spacingH);
                const y = startY + row * (baseShape.height + spacingV);

                cloneShape(slide, baseShape, x, y);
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
        const slides = context.presentation.getSelectedSlides();
        shapes.load('items');
        slides.load('items');
        await context.sync();

        const baseShape = shapes.items[0];
        const slide = slides.items[0];

        baseShape.load(['left', 'top', 'width', 'height', 'geometricShapeType', 'type', 'name', 'fill', 'line']);
        await context.sync();

        const startX = baseShape.left;
        const startY = baseShape.top;

        for (let i = 1; i <= numberOfCopies; i++) {
            let x, y;
            if (isHorizontal) {
                x = startX + i * (baseShape.width + spacing);
                y = startY;
            } else {
                x = startX;
                y = startY + i * (baseShape.height + spacing);
            }
            cloneShape(slide, baseShape, x, y);
        }
        await context.sync();
    });
}

/* ===== Oval Pattern ===== */
async function createOvalPattern(numberOfCopies) {
    const radiusX = parseFloat(document.getElementById('radiusX').value);
    const radiusY = parseFloat(document.getElementById('radiusY').value);

    await PowerPoint.run(async (context) => {
        const shapes = context.presentation.getSelectedShapes();
        const slides = context.presentation.getSelectedSlides();
        shapes.load('items');
        slides.load('items');
        await context.sync();

        const baseShape = shapes.items[0];
        const slide = slides.items[0];

        baseShape.load(['left', 'top', 'width', 'height', 'geometricShapeType', 'type', 'name', 'fill', 'line']);
        await context.sync();

        const centerX = baseShape.left + baseShape.width / 2;
        const centerY = baseShape.top + baseShape.height / 2;
        const angleIncrement = 360 / numberOfCopies;

        for (let i = 1; i <= numberOfCopies; i++) {
            const angle = (i - 1) * angleIncrement;
            const angleRad = angle * Math.PI / 180;
            const x = centerX + radiusX * Math.cos(angleRad) - baseShape.width / 2;
            const y = centerY + radiusY * Math.sin(angleRad) - baseShape.height / 2;

            cloneShape(slide, baseShape, x, y);
        }
        await context.sync();
    });
}

/* ===== Heart Pattern ===== */
async function createHeartPattern(numberOfCopies) {
    const heartSize = parseFloat(document.getElementById('heartSize').value);

    await PowerPoint.run(async (context) => {
        const shapes = context.presentation.getSelectedShapes();
        const slides = context.presentation.getSelectedSlides();
        shapes.load('items');
        slides.load('items');
        await context.sync();

        const baseShape = shapes.items[0];
        const slide = slides.items[0];

        baseShape.load(['left', 'top', 'width', 'height', 'geometricShapeType', 'type', 'name', 'fill', 'line']);
        await context.sync();

        // Calculate center
        const centerX = baseShape.left + baseShape.width / 2;
        const centerY = baseShape.top + baseShape.height / 2;

        for (let i = 1; i <= numberOfCopies; i++) {
            const t = (i - 1) * 2 * Math.PI / numberOfCopies;

            // Heart curve equations (modified for better scale)
            // Parametric equations for heart
            const x_offset = heartSize * 16 * Math.pow(Math.sin(t), 3);
            const y_offset = -heartSize * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));

            const x = centerX + x_offset - baseShape.width / 2;
            const y = centerY + y_offset - baseShape.height / 2;

            cloneShape(slide, baseShape, x, y);
        }
        await context.sync();
    });
}

function showStatus(message, type = 'info') {
    const statusEl = document.getElementById('statusMessage');
    statusEl.textContent = message;
    statusEl.className = `status-message ${type}`;
    statusEl.style.display = 'block';
    if (type === 'success') {
        setTimeout(hideStatus, 5000);
    }
}

function hideStatus() {
    document.getElementById('statusMessage').style.display = 'none';
}

function showHelp() {
    alert("Select a shape, choose a pattern, and click Generate!");
}
