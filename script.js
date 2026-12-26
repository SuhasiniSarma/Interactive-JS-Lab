/*alert("Welcome to our JavaScript Learning Platform! You can even test your own code here.");*/


const startButton = document.getElementById("startBtn");
startButton.addEventListener("click", function() {
    const variablesSection =
        document.getElementById("variables");
    variablesSection.scrollIntoView({
        behavior: "smooth"
    });
});


const codeEditor = document.getElementById("codeEditor");
const runButton = document.getElementById("runBtn");
const output = document.getElementById("output");


runButton.addEventListener("click", function() {
//By this we get the code from the enterer.
    const code = codeEditor.value;
    output.textContent = "";
    const logs = [];


    const customConsole = {

        log: function(...arg) {
            const message = arg.map(function(value) {
                if (typeof value === "object" && value !== null) {
                    return JSON.stringify(value);
                }
                return String(value);
            }).join(" ");
            logs.push(message);

        }

    };

    try {
       const execute = new Function("console", code);
        execute(customConsole);
        if (logs.length > 0) {
            output.textContent = logs.join("\n");
        }
        else {
        }

    }
    catch(error) {

        output.textContent =
            error.name + ": " + error.message;
    }
});

const clearButton = document.getElementById("clearBtn");
clearButton.addEventListener("click", function() {
    codeEditor.value = "";
    output.textContent = "Your output will appear here...";
});

