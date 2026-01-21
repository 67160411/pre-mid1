let display = "0";
let operand1 = null;
let operator = null;
let history = [];

const displayEl = document.getElementById("display");
const historyEl = document.getElementById("history-list");

/* Update UI */
function updateDisplay() {
  displayEl.textContent = display;
}

function updateHistory() {
  historyEl.innerHTML = history
    .slice()
    .reverse()
    .map((item) => `<p>${item}</p>`)
    .join("");
}

/* Number buttons */
document.querySelectorAll("[data-num]").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (display === "0") {
      display = btn.dataset.num;
    } else {
      display += btn.dataset.num;
    }
    updateDisplay();
  });
});

/* Decimal */
document.getElementById("btn-decimal").addEventListener("click", () => {
  if (!display.includes(".")) {
    display += ".";
    updateDisplay();
  }
});

/* Operators */
document.querySelectorAll("[data-op]").forEach((btn) => {
  btn.addEventListener("click", () => {
    operand1 = Number(display);
    operator = btn.dataset.op;
    display = "0";
  });
});

/* Equals */
document.getElementById("btn-equals").addEventListener("click", () => {
  if (operand1 === null || operator === null) return;

  const operand2 = Number(display);
  let result;

  switch (operator) {
    case "+":
      result = operand1 + operand2;
      break;
    case "-":
      result = operand1 - operand2;
      break;
    case "*":
      result = operand1 * operand2;
      break;
    case "÷":
      if (operand2 === 0) return alert("Cannot divide by zero");
      result = operand1 / operand2;
      break;
  }

  history.push(`${operand1} ${operator} ${operand2} = ${result}`);
  display = String(result);
  operand1 = null;
  operator = null;

  updateDisplay();
  updateHistory();
});

/* Clear */
document.getElementById("btn-clear").addEventListener("click", () => {
  display = "0";
  operand1 = null;
  operator = null;
  updateDisplay();
});
