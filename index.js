const clickers = document.querySelectorAll("button");
const answer = document.getElementById("result");

for (let i = 0; i < clickers.length; i++) {
  clickers[i].addEventListener("click", () => {
    const buttonValue = clickers[i].textContent;
    if (buttonValue === "C") {
        clearResults();
    
    }
    else if (buttonValue === "=") {
        calculateResults();
    }
    else {
        displayValue(buttonValue);
    }
  });
}

function clearResults(){
    answer.value = "";
}

function calculateResults(){
    answer.value = eval(answer.value); 
}

function displayValue(buttonValue){
    answer.value = answer.value + buttonValue;
}