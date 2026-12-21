let secretNumber = Math.floor(Math.random() * 100) + 1;
let attemptsLeft = 10;

const guessInput = document.querySelector("#guessInput");
const guessButton = document.querySelector("#guessButton");
const message = document.querySelector("#message");
const attempts = document.querySelector("#attempts");
const restartButton = document.querySelector("#restartButton");

function checkGuess() {
  const guess = Number(guessInput.value);

  if (guessInput.value === "" || !Number.isInteger(guess) || guess < 1 || guess > 100) {
    message.textContent = "Enter a whole number from 1 to 100.";
    return;
  }

  attemptsLeft = attemptsLeft - 1;

  if (guess === secretNumber) {
    message.textContent = "🎉 You got it!";
    endGame();
  } else if (attemptsLeft === 0) {
    message.textContent = `Game over! The number was ${secretNumber}.`;
    endGame();
  } else if (guess < secretNumber) {
    message.textContent = "Too low ⬇️ Try higher.";
  } else {
    message.textContent = "Too high ⬆️ Try lower.";
  }

  attempts.textContent = `Tries left: ${attemptsLeft}`;
  guessInput.value = "";
  guessInput.focus();
}

function endGame() {
  guessInput.disabled = true;
  guessButton.disabled = true;
  restartButton.hidden = false;
}

function restartGame() {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  attemptsLeft = 10;
  message.textContent = "";
  attempts.textContent = "";
  guessInput.disabled = false;
  guessButton.disabled = false;
  restartButton.hidden = true;
  guessInput.focus();
}

guessButton.addEventListener("click", checkGuess);
restartButton.addEventListener("click", restartGame);