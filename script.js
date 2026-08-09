// Basic calculator logic
const display = document.getElementById('display');
const keys = document.querySelector('.keys');

keys.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;

  const value = btn.dataset.value;
  const action = btn.dataset.action;

  if (action === 'clear') {
    display.value = '';
    return;
  }

  if (action === 'back') {
    display.value = display.value.slice(0, -1);
    return;
  }

  if (action === 'equals') {
    calculate();
    return;
  }

  // append numbers or operators
  if (value) {
    display.value += value;
  }
});

function calculate(){
  try {
    let expr = display.value.replace(/×/g, '*').replace(/÷/g, '/');
    // sanitize: allow digits, operators, parentheses, decimal point, spaces
    if (!/^[0-9+\-*/(). %]+$/.test(expr)) {
      throw new Error('Invalid characters');
    }
    // eslint-disable-next-line no-new-func
    const result = Function('return ' + expr)();
    display.value = String(result);
  } catch (err) {
    display.value = 'Error';
    setTimeout(()=> display.value = '', 900);
  }
}

// keyboard support
window.addEventListener('keydown', (e) => {
  const allowed = '0123456789+-/*().';
  if (allowed.includes(e.key)) {
    display.value += e.key;
    e.preventDefault();
    return;
  }
  if (e.key === 'Enter') { calculate(); e.preventDefault(); }
  if (e.key === 'Backspace') { display.value = display.value.slice(0,-1); }
  if (e.key === 'Escape') { display.value = ''; }
});
