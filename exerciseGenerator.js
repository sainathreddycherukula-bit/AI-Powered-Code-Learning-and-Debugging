// Exercise generator based on difficulty levels
function generateExercise() {
    const exercises = {
        beginner: [
            {
                title: "Hello World",
                description: "Write a function that returns 'Hello, World!'",
                template: "function helloWorld() {\n    // Your code here\n}"
            },
            {
                title: "Sum Two Numbers",
                description: "Write a function that takes two numbers and returns their sum.",
                template: "function sum(a, b) {\n    // Your code here\n}"
            }
        ],
        intermediate: [
            {
                title: "Factorial",
                description: "Write a recursive function to calculate factorial of a number.",
                template: "function factorial(n) {\n    // Your code here\n}"
            },
            {
                title: "Array Filter",
                description: "Write a function that filters even numbers from an array.",
                template: "function filterEven(arr) {\n    // Your code here\n}"
            }
        ],
        advanced: [
            {
                title: "Binary Search",
                description: "Implement binary search algorithm.",
                template: "function binarySearch(arr, target) {\n    // Your code here\n}"
            },
            {
                title: "Promise Chain",
                description: "Create a promise chain that resolves with a message.",
                template: "function promiseChain() {\n    // Your code here\n}"
            }
        ]
    };

    const levels = Object.keys(exercises);
    const randomLevel = levels[Math.floor(Math.random() * levels.length)];
    const levelExercises = exercises[randomLevel];
    const randomExercise = levelExercises[Math.floor(Math.random() * levelExercises.length)];

    return `Difficulty: ${randomLevel.charAt(0).toUpperCase() + randomLevel.slice(1)}\n\n${randomExercise.title}\n\n${randomExercise.description}\n\nTemplate:\n${randomExercise.template}`;
}
