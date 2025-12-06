// ---------------------------
// 1. Hoisting Demo
// ---------------------------
hoistedFunction(); // Works because function declarations are hoisted

function hoistedFunction() {
    console.log("[Hoisting Demo] Function executed before declaration");
}



// ---------------------------
// 2. Calculator Core Functions
// ---------------------------
function performOperation(type) {

    // DOM: Get values
    let n1 = document.getElementById("num1").value;
    let n2 = document.getElementById("num2").value;

    // Convert to numbers
    n1 = Number(n1);
    n2 = Number(n2);

    let result;

    // Conditionals + Operators
    switch(type) {
        case "add": result = n1 + n2; break;
        case "sub": result = n1 - n2; break;
        case "mul": result = n1 * n2; break;
        case "div": result = n1 / n2; break;
        default: result = "Invalid Operation!";
    }

    console.log(`[User Input] Number1: ${n1}, Number2: ${n2}`);
    console.log(`[Operation] ${n1} ${type} ${n2} = ${result}`);

    // DOM Update
    const box = document.getElementById("resultBox");
    box.innerText = result;

    // Animation trigger
    box.style.animation = "flashResult 0.5s";
    setTimeout(() => box.style.animation = "", 600);

    console.log("[Animation Triggered] Keyframe effect on result box");
}



// ---------------------------
// 3. BOM Interaction
// ---------------------------
document.getElementById("clearBtn").addEventListener("click", () => {
    const box = document.getElementById("resultBox");
    box.innerText = "Result will appear here";
    box.style.animation = "";
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    console.log("[BOM Alert] Result cleared");
});



// ---------------------------
// 4. Currying Demo
// ---------------------------
function greet(name) {
    return function(message) {
        return function(extra) {
            console.log(`[Currying Demo] Hello ${name}! ${message} ${extra}`);
        };
    };
}

greet("John")("Welcome")("Back!");



// ---------------------------
// 5. TDZ Demo
// ---------------------------
console.log("TDZ Example:");
try {
    console.log(x);  // Throws error
} catch(e) {
    console.log("Accessing x before declaration → TDZ Error");
}

let x = 20;



// ---------------------------
// 6. JS Runtime Environment Demo
// ---------------------------
console.log("=== JS Runtime Environment Demo ===");

function first() {
    console.log("First function executed");
    second();
}

function second() {
    console.log("Second function executed");
}

first();  // Call stack flow

