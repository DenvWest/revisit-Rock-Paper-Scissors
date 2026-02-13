const buttons = document.querySelectorAll('#buttons button');
const resultEl = document.querySelector('#result');
const scoreEl = document.querySelector('#score');
const winnerEl = document.querySelector('#winner');
const resetBtn = document.querySelector('#reset');

console.log("buttons found:", document.querySelectorAll("#buttons button").length);
console.log("resultEl:", document.querySelector("#result"));
console.log("scoreEl:", document.querySelector("#score"));
console.log("winnerEl:", document.querySelector("#winner"));
console.log("resetBtn:", document.querySelector("#reset"));


let playerScore = 0;
let computerScore = 0;
const WIN_SCORE = 5;

function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    const idx = Math.floor(Math.random() * choices.length);
    return choices[idx];
}

function playRound(playerSelection, computerSelection) {
    if (playerSelection === computerSelection) return "tie";

    const playerWins =
        (playerSelection === "rock" && computerSelection === "scissors") ||
        (playerSelection === "paper" && computerSelection === "rock") ||
        (playerSelection === "scissors" && computerSelection === "paper");

    return playerWins ? "win" : "lose";
}

function updateScoreText() {
    scoreEl.textContent = `Player: ${playerScore} - Computer: ${computerScore}`;
}

function endGame(message) {
    winnerEl.textContent = message;
    buttons.forEach((b) => (b.disabled = true));
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;
    resultEl.textContent = "";
    winnerEl.textContent = "";
    buttons.forEach((b) => (b.disabled = false));
    updateScoreText();
}

buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
        if (playerScore >= WIN_SCORE || computerScore >= WIN_SCORE) return;

        const playerChoice = btn.dataset.choice; // is al "rock/paper/scissors"
        const computerChoice = getComputerChoice();
        const outcome = playRound(playerChoice, computerChoice);

        if (outcome === "win") playerScore++;
        if (outcome === "lose") computerScore++;

        resultEl.textContent =
            `You: ${playerChoice}, computer: ${computerChoice} - ${outcome.toUpperCase()}`;

        updateScoreText();

        if (playerScore === WIN_SCORE) endGame("You win the game!");
        if (computerScore === WIN_SCORE) endGame("Computer wins the game!");
    });
});

resetBtn.addEventListener('click', resetGame);

updateScoreText();
