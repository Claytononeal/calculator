alert("JS IS RUNNING");
console.log("SCRIPT is LOADED");

const display = document.getElementById("display");

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        appendToDisplay(button.textContent);
    });
});

function appendToDisplay(input) {
   if (display.textContent === "0") {
    display.textContent = input;
   } else{
    display.textContent += input;
   }
}

function calculate() {
    try {
    display.textContent = eval(display.textContent);
    } catch {
        display.textContent = "Error"
    }
}
    
function clearDisplay() {
    display.textContent = "0"
}
function backspace(){
    display.textContent = display.textContent.slice(0,-1);
    if (display.textContent === "") {
        display.textContent = "0";
    }
}
function percent() {
    display.textContent = display.textContent / 100;
}