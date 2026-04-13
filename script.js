const choices = ["rock", "paper", "scissors"];

const userScoreEl = document.getElementById("user-score");
const computerScoreEl = document.getElementById("computer-score");
const choicesDisplayEl = document.getElementById("choices-display");
const resultDisplayEl = document.getElementById("result-display");
const choiceButtons = document.querySelectorAll(".choice-btn");
const resetButton = document.getElementById("reset-btn");

let userScore = 0;
let computerScore = 0;

function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

function formatChoice(choice) {
  return choice.charAt(0).toUpperCase() + choice.slice(1);
}

function getRoundResult(userChoice, computerChoice) {
  if (userChoice === computerChoice) {
    return "draw";
  }

  const userWins =
    (userChoice === "rock" && computerChoice === "scissors") ||
    (userChoice === "paper" && computerChoice === "rock") ||
    (userChoice === "scissors" && computerChoice === "paper");

  return userWins ? "win" : "lose";
}

function updateScoreboard(result) {
  if (result === "win") {
    userScore += 1;
  } else if (result === "lose") {
    computerScore += 1;
  }

  userScoreEl.textContent = userScore;
  computerScoreEl.textContent = computerScore;
}

function updateResultText(result) {
  resultDisplayEl.classList.remove("result-win", "result-lose", "result-draw");

  if (result === "win") {
    resultDisplayEl.textContent = "You Win!";
    resultDisplayEl.classList.add("result-win");
  } else if (result === "lose") {
    resultDisplayEl.textContent = "You Lose!";
    resultDisplayEl.classList.add("result-lose");
  } else {
    resultDisplayEl.textContent = "It's a Draw!";
    resultDisplayEl.classList.add("result-draw");
  }
}

// Handles one round after the user clicks a choice button.
function handleUserChoice(userChoice) {
  const computerChoice = getComputerChoice();
  const result = getRoundResult(userChoice, computerChoice);

  choicesDisplayEl.textContent = `You chose: ${formatChoice(userChoice)} | Computer chose: ${formatChoice(computerChoice)}`;
  updateResultText(result);
  updateScoreboard(result);
}

function resetGame() {
  userScore = 0;
  computerScore = 0;

  userScoreEl.textContent = "0";
  computerScoreEl.textContent = "0";
  choicesDisplayEl.textContent = "You chose: - | Computer chose: -";

  resultDisplayEl.textContent = "Make your move!";
  resultDisplayEl.classList.remove("result-win", "result-lose", "result-draw");
}

choiceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    handleUserChoice(button.dataset.choice);
  });
});

resetButton.addEventListener("click", resetGame);
