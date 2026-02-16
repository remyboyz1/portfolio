const display = document.getElementById('display');
const keys = document.querySelector('.keys');

let expression = '0';

function updateDisplay() {
  display.textContent = expression;
}

function appendValue(value) {
  if (expression === '0' && value !== '.') {
    expression = value;
    return;
  }

  const operators = ['+', '-', '*', '/', '%'];
  const lastChar = expression.at(-1);

  if (operators.includes(value) && operators.includes(lastChar)) {
    expression = expression.slice(0, -1) + value;
    return;
  }

  if (value === '.') {
    const parts = expression.split(/[+\-*/%]/);
    if (parts.at(-1).includes('.')) {
      return;
    }
  }

  expression += value;
}

function clearAll() {
  expression = '0';
}

function deleteLast() {
  expression = expression.length <= 1 ? '0' : expression.slice(0, -1);
}

function calculate() {
  try {
    const result = Function(`"use strict"; return (${expression})`)();
    expression = Number.isFinite(result) ? String(result) : 'Error';
  } catch {
    expression = 'Error';
  }
}

keys.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;

  const { action, value } = button.dataset;

  if (action === 'clear') clearAll();
  else if (action === 'delete') deleteLast();
  else if (action === 'calculate') calculate();
  else if (value) appendValue(value);

  if (expression === 'Error' && value) {
    expression = value;
  }

  updateDisplay();
});

document.addEventListener('keydown', (event) => {
  const allowedKeys = '0123456789.+-*/%';

  if (allowedKeys.includes(event.key)) {
    if (expression === 'Error') expression = '0';
    appendValue(event.key);
    updateDisplay();
  } else if (event.key === 'Enter' || event.key === '=') {
    calculate();
    updateDisplay();
  } else if (event.key === 'Backspace') {
    deleteLast();
    updateDisplay();
  } else if (event.key === 'Escape') {
    clearAll();
    updateDisplay();
  }
});

updateDisplay();
