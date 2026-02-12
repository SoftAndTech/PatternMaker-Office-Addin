/* global Office */

// Initialize Office.js
Office.onReady(() => {
    console.log('Commands initialized');
});

// Show Help Function (called from ribbon button)
function showHelp(event) {
    const helpMessage = `Pattern Maker - Help

How to use:
1. Create a shape in PowerPoint
2. Select the shape
3. Click 'Create Pattern' button
4. Choose pattern type and parameters
5. Click 'Generate Pattern'

Supported Patterns:
• Circle: Arrange shapes in a circular pattern
• Square: Arrange shapes in a square grid
• Line: Arrange shapes in a straight line
• Oval: Arrange shapes in an elliptical pattern
• Heart: Arrange shapes in a heart pattern

Tips:
• Start with fewer copies (10-20) and adjust
• Use Ctrl+Z to undo a pattern
• Experiment with different parameters
• Group shapes after creating a pattern

© 2026 SOFT AND TECH SOLUTIONS`;

    Office.context.ui.displayDialogAsync(
        'about:blank',
        { height: 50, width: 30 },
        (result) => {
            if (result.status === Office.AsyncResultStatus.Succeeded) {
                const dialog = result.value;
                dialog.addEventHandler(Office.EventType.DialogMessageReceived, () => {
                    dialog.close();
                });
            }
        }
    );

    // Fallback to alert if dialog fails
    alert(helpMessage);

    // Signal completion
    event.completed();
}

// Register functions for ribbon commands
Office.actions.associate("showHelp", showHelp);
