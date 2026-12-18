function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) { return a / b; }

const resultEl = document.getElementById('result');

function calculate(op, a, b) {
  switch (op) {
    case '+': return add(a, b);
    case '-': return subtract(a, b);
    case '*': return multiply(a, b);
    case '/': return divide(a, b);
  }
}

document.getElementById('operations').onclick = e => {
  const op = e.target.dataset.op;
  if (!op) return;

  // A number input gives an empty string when blank or not a number
  const a = document.getElementById('a').value;
  const b = document.getElementById('b').value;

  if (a.trim() === '' || b.trim() === '') {
    resultEl.textContent = 'Enter a valid number in both boxes.';
    return;
  }

  const first = Number(a);
  const second = Number(b);

  if (!Number.isFinite(first) || !Number.isFinite(second)) {
    resultEl.textContent = 'Enter a valid number in both boxes.';
    return;
  }
  if (op === '/' && second === 0) {
    resultEl.textContent = 'You cannot divide by zero.';
    return;
  }

  const result = calculate(op, first, second);
  resultEl.textContent = Number.isFinite(result)
    ? 'Result: ' + result
    : 'The result is too large to show.';
};
