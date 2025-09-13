// Simple interactive tutorial with step-by-step guidance
const tutorialSteps = [
    "Step 1: Write a function in the code editor.",
    "Step 2: Click 'Analyze Code' to get an explanation of your code.",
    "Step 3: Click 'Debug Code' to find any errors or issues.",
    "Step 4: Try generating a programming exercise by clicking 'Generate Exercise'.",
    "Step 5: Follow the exercise instructions and write your solution.",
    "Step 6: Repeat the analysis and debugging steps to improve your code."
];

let currentStep = 0;

function startTutorial() {
    if (currentStep >= tutorialSteps.length) {
        currentStep = 0;
    }
    alert(tutorialSteps[currentStep]);
    currentStep++;
}
