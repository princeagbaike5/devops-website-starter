let count = 0;
const countDisplay = document.getElementById('count');
const countButton = document.getElementById('count-button');

countButton.addEventListener('click', () => {
  count += 1;
  countDisplay.textContent = count;
});

// New reset functionality

const resetButton = document.getElementById('reset-button');

resetButton.addEventListener('click', () => {

    count = 0;

    countDisplay.textContent = count;

});
