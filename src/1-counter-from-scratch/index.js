const counter = document.getElementById('counter');
const incrementBtn = document.getElementById('btn-increment');
const resetBtn = document.getElementById('btn-reset');
let count = 0;
incrementBtn.addEventListener('click', () => {
  count++;
  counter.textContent = `${count}`;
});

resetBtn.addEventListener('click', () => {
  count = 0;
  counter.textContent = `${count}`;
});
