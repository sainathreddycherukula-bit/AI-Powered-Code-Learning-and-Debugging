// Initialize CodeMirror editor
const editor = CodeMirror.fromTextArea(document.getElementById('code-editor'), {
    mode: 'javascript',
    theme: 'monokai',
    lineNumbers: true,
    tabSize: 2,
    indentUnit: 2,
    matchBrackets: true,
    autoCloseBrackets: true,
});

// Get buttons and output div
const analyzeBtn = document.getElementById('analyze-btn');
const debugBtn = document.getElementById('debug-btn');
const generateExerciseBtn = document.getElementById('generate-exercise-btn');
const tutorialBtn = document.getElementById('tutorial-btn');
const outputDiv = document.getElementById('output');

// Event listeners
analyzeBtn.addEventListener('click', () => {
    const code = editor.getValue();
    const analysis = analyzeCode(code);
    outputDiv.textContent = analysis;
});

debugBtn.addEventListener('click', () => {
    const code = editor.getValue();
    const debugInfo = detectErrors(code);
    outputDiv.textContent = debugInfo;
});

generateExerciseBtn.addEventListener('click', () => {
    const exercise = generateExercise();
    outputDiv.textContent = exercise;
});

tutorialBtn.addEventListener('click', () => {
    startTutorial();
});
