// Simple error detection and debugging suggestions
function detectErrors(code) {
    if (!code.trim()) {
        return "Please enter some code to debug.";
    }
    let errors = [];

    // Check for common syntax errors (very basic)
    try {
        new Function(code);
    } catch (e) {
        errors.push(`Syntax Error: ${e.message}`);
    }

    // Suggest debugging tips
    if (errors.length === 0) {
        return "No syntax errors detected. Try running your code or adding console.log statements to debug.";
    } else {
        return errors.join('\n');
    }
}
