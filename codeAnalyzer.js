// Simple code analysis and explanation function
function analyzeCode(code) {
    if (!code.trim()) {
        return "Please enter some code to analyze.";
    }
    // Basic analysis: count lines, functions, variables
    const lines = code.split('\n').length;
    const functionCount = (code.match(/function\s+\w+/g) || []).length;
    const varCount = (code.match(/(var|let|const)\s+\w+/g) || []).length;

    let explanation = `Code Analysis:\n- Total lines: ${lines}\n- Functions: ${functionCount}\n- Variables: ${varCount}\n\n`;

    // Provide simple explanation for functions
    if (functionCount > 0) {
        explanation += "Functions detected: This code contains function definitions which encapsulate reusable logic.\n";
    } else {
        explanation += "No function definitions detected.\n";
    }

    return explanation;
}
