const buttons = document.querySelectorAll('buttons button');
const resultEl = document.getElementById('result');

buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const playerChoice = btn.dataset.choice;
        resultEl.textContent = `You clicked: ${playerChoice}`;
    });
});
