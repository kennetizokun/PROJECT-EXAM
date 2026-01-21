// Get elements
const screen = document.getElementById("screen");
const history = document.getElementById("history");
const buttons = document.querySelectorAll("button");

//Store the current calculation
let expression = "";

// Add click event to every button
buttons.forEach(button => {
    button.addEventListener("click", () => {
        handleInput(button.innerText);
    });
});


//Handle input from buttons
function handleInput(value) {
    if (value === "C") {
        expression = "";
        screen.value = expression;
        return;
    }

        
//Backspace functionatlity
    if (value === "⌫") {
            expression = expression.slice(0, -1);
            screen.value = expression;
            return;
        }   

//Calculate result     
    if (value === "=") {
      calculate();
      return;
    }
    
//Convert symbols to JavaScript operators
    if (value === "÷") value = "/";
    if (value === "×") value = "*";
    if (value === "−") value = "-";

    expression += value;
    screen.value = expression;
  
}

// Evaluate the expression and update history
function calculate() {
    try {
        const result = eval(expression);
        addToHistory(`${expression} = ${result}`);
        expression = result.toString();
        screen.value = expression;
    }catch{
        screen.value = "Error";
        expression = "";
    }
}

function addToHistory(text) {
    const li = document.createElement("li");
    li.innerText = text;
    history.prepend(li);

}

//Keyboard support
document.addEventListener("keydown", (event) => {
   if("0123456789+-*/.".includes(event.key)) {
        expression += event.key;
        screen.value = expression;
   }

    if (event.key === "Enter") {
        calculate();
    }

    if (event.key === "Backspace") {
        expression = expression.slice(0, -1);
        screen.value = expression;
    }

    if (event.key === "Escape") {
        expression = "";
        screen.value = expression;
    }
});