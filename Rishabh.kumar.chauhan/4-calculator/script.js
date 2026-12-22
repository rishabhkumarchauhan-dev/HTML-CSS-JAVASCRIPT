function calculate(op) {
  const first = document.getElementById("num1").value;
  const second = document.getElementById("num2").value;
  const result = document.getElementById("result");

  if (first === "" || second === "") {
    result.textContent = "Please enter both numbers.";
    return;
  }
  const a = Number(first);
  const b = Number(second);
  let answer;

  if (op === "+") answer = a + b;
  else if (op === "-") answer = a - b;
  else if (op === "*") answer = a * b;
  else if (b === 0) {
    result.textContent = "Cannot divide by zero.";
    return;
  } else answer = a / b;

  result.textContent = "Result: " + Number(answer.toFixed(10));
}
