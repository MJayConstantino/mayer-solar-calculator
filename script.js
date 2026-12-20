function calculate() {
  let solar = document.getElementById("solar").valueAsNumber;
  let grid = document.getElementById("grid").valueAsNumber;
  let result = document.getElementById("result");

  let total = solar + grid;

  if (!total || solar < 0 || grid < 0) {
    result.textContent = "Invalid input";
    return;
  }

  let percentage = (solar / total) * 100;

  result.textContent = percentage.toFixed(1) + "% solar energy";
}

calculate();
