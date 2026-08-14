const screen = document.getElementById('screen');
const numberButtons = document.querySelectorAll('.btn.number');
const operatorButtons = document.querySelectorAll('.btn.operator');
let currentInput = '';
let firstNumber = "";
let operator = "";
let clearButton = document.getElementById("clear");
const plusMinusButton = document.getElementById("plusminus");
const percentageButton = document.getElementById("percentage")



numberButtons.forEach((button) => {

    button.addEventListener("click", () => {



        if (button.innerText === ".") {

            if (currentInput.includes(".")) {
                return;
            }

        }

        // button.innerText
        currentInput += button.innerText
        screen.innerText = currentInput;





    });
});


operatorButtons.forEach((button) => {
    button.addEventListener('click', () => {


    if (button.innerText == "=") {
        let num1 = Number(firstNumber);
        let secondNumber = Number(currentInput);
        let Result;
        
        
        if (operator == "+") {
            
            Result = num1 + secondNumber;
            screen.innerText = Result;
            currentInput = Result.toString();
        }

            if (operator == "-") {

                Result = num1 - secondNumber;
                screen.innerText = Result;
                currentInput = Result.toString();
            }

            if (operator == "*") {

                Result = num1 * secondNumber;
                screen.innerText = Result;
                currentInput = Result.toString();
            }
            if (operator == "/") {
                
                Result = num1 / secondNumber;
                screen.innerText = Result;
                currentInput = Result.toString();
                
            }

            
        }
        
        
        else {
            firstNumber = currentInput;
            operator = button.innerText;
            currentInput = "";
            screen.innerText = "0";

            
        }
        
    
    });
});



clearButton.addEventListener("click", () => {

    screen.innerText = "0";
    currentInput = "";
    firstNumber = "";
    operator = "";


});



plusMinusButton.addEventListener("click", () => {


    if (currentInput === "") {
        return;
    }

    // Agar already negative hai
    if (currentInput.startsWith("-")) {

        currentInput = currentInput.slice(1);

    } else {

        // Agar positive hai
        currentInput = "-" + currentInput;

    }

    screen.innerText = currentInput;


})



percentageButton.addEventListener("click", () => {

    if (currentInput === "") {
        return;

    }

    currentInput = Number(currentInput);
    currentInput = currentInput / 100;
    currentInput = currentInput.toString();
    screen.innerText = currentInput;



});








document.addEventListener("keydown", (event) => {
    if (event.key >= "0" && event.key <= "9") {
        currentInput += event.key;
        screen.innerText = currentInput;
    }

    if (event.key === "Enter") {

        let num1 = Number(firstNumber);
        let secondNumber = Number(currentInput);
        let Result;


        if (operator === "+") {
            Result = num1 + secondNumber;
        }

        if (operator === "-") {
            Result = num1 - secondNumber;
        }

        if (operator === "*") {
            Result = num1 * secondNumber;
        }

        if (operator === "/") {
            Result = num1 / secondNumber;
        }

        screen.innerText = Result;
        currentInput = Result.toString();


    }

    if (
        event.key === "+" ||
        event.key === "-" ||
        event.key === "*" ||
        event.key === "/"
    ) {
        firstNumber = currentInput;
        operator = event.key;
        currentInput = "";
        screen.innerText = "0";
    }

    if(event.key === "Escape"){
        screen.innerText = "0";
        currentInput="";
        firstNumber = "";
        operator = "";

    }


    if (event.key === "Backspace") {
        currentInput = currentInput.slice(0, -1);
        screen.innerText = currentInput || "0";
    }


});


































