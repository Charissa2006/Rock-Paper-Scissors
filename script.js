const choices = document.querySelectorAll(".choice");
const result = document.getElementById("result");
const playerChoiceText = document.getElementById("player-choice");
const computerChoiceText = document.getElementById("computer-choice");
const playerScoreText = document.getElementById("player-score");
const computerScoreText = document.getElementById("computer-score");
const resetBtn = document.getElementById("reset-btn");

let playerScore = 0;
let computerScore = 0;

choices.forEach(button => {
    button.addEventListener("click", () => {
        const playerChoice = button.dataset.choice;
        playGame(playerChoice);
    });
});

function playGame(playerChoice) {
    const options = ["rock", "paper", "scissors"];
    const computerChoice =
        options[Math.floor(Math.random() * options.length)];

    playerChoiceText.textContent = playerChoice;
    computerChoiceText.textContent = computerChoice;

    let winner = "";

    if (playerChoice === computerChoice) {
        winner = "It's a Draw!";
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {
        winner = "You Win!";
        playerScore++;
    } else {
        winner = "Computer Wins!";
        computerScore++;
    }

    result.textContent = winner;
    playerScoreText.textContent = playerScore;
    computerScoreText.textContent = computerScore;
}

resetBtn.addEventListener("click", () => {
    playerScore = 0;
    computerScore = 0;

    playerScoreText.textContent = 0;
    computerScoreText.textContent = 0;

    playerChoiceText.textContent = "-";
    computerChoiceText.textContent = "-";

    result.textContent = "Choose your move!";
});