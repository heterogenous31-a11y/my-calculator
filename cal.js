let display = document.querySelector("input");
let buttons = document.querySelectorAll("button");

let expression = "";

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        let value = button.innerText;

        // All Clear
        if (value === "AC") {
            expression = "";
            display.value = "0";
        }

        // Delete Last Character
        else if (value === "DEL") {
            expression = expression.slice(0, -1);
            display.value = expression || "0";
        }

        // Calculate Result
        else if (value === "=") {
            try {
                expression = eval(expression).toString();
                display.value = expression;
            } catch {
                display.value = "Error";
                expression = "";
            }
        }

        // Percentage
        else if (value === "%") {
            expression += "/100";
            display.value = expression;
        }

        // Numbers and Operators
        else {
            expression += value;
            display.value = expression;
        }
    });
});
