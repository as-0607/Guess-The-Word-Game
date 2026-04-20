// Setting Game Name
let gameName = "Guess the Word";
document.title = gameName;
document.querySelector("h1").innerHTML = gameName;
document.querySelector("footer").innerHTML =
  `Copyright &copy; ${gameName} Game created in Front-end Tutorial`;

// Setting Game Options
let numberOfTries = 6;
let numberOfLetters = 6;
let currentTry = 1;
let message = document.querySelector(".message");

// manage words
let wordToGuess = "";
const words = [
  "people",
  "little",
  "number",
  "system",
  "public",
  "should",
  "school",
  "family",
  "mother",
  "father",
  "friend",
  "animal",
  "letter",
  "market",
  "change",
  "result",
  "reason",
  "future",
  "health",
  "travel",
  "nature",
  "energy",
  "beauty",
  "memory",
  "effect",
  "office",
  "speech",
  "nation",
  "growth",
  "income",
  "policy",
  "player",
  "writer",
  "driver",
  "reader",
  "seller",
  "doctor",
  "lawyer",
  "artist",
  "author",
  "editor",
  "leader",
  "member",
  "worker",
  "broker",
  "dealer",
  "farmer",
  "singer",
  "dancer",
];
wordToGuess = words[Math.floor(Math.random() * words.length)].toLowerCase();

const inputContainer = document.querySelector(".inputs");
function generateInput() {
  for (let i = 1; i <= numberOfTries; i++) {
    const inputRow = document.createElement("div");
    inputRow.classList.add(`try${i}`);
    inputRow.innerHTML = `<span>Try ${i}</span>`;
    if (i !== 1) inputRow.classList.add("disabled-inputs");
    for (let j = 1; j <= numberOfLetters; j++) {
      const input = document.createElement("input");
      input.type = "text";
      input.id = `guess${i}-letter${j}`;
      input.maxLength = 1;
      inputRow.appendChild(input);
    }
    inputContainer.appendChild(inputRow);
  }

  disableInputs();

  // Adding event listener to convert input to uppercase
  const inputs = document.querySelectorAll("input");
  inputs.forEach((input, index) => {
    input.addEventListener("input", function () {
      this.value = this.value.toUpperCase();
      const nextInput = inputs[index + 1];
      if (nextInput) {
        nextInput.focus();
      }
    });

    input.addEventListener("keydown", function (event) {
      const currentIndex = Array.from(inputs).indexOf(this);
      if (event.key === "ArrowRight") {
        const nextInput = currentIndex + 1;
        if (nextInput < inputs.length) {
          inputs[nextInput].focus();
        }
      }
      if (event.key === "ArrowLeft") {
        const previousInput = currentIndex - 1;
        if (previousInput >= 0) {
          inputs[previousInput].focus();
        }
      }
    });
  });
}

const checkButton = document.querySelector(".check");
checkButton.addEventListener("click", handleGuess);

function handleGuess() {
  let successGuess = true;

  for (let i = 1; i <= numberOfLetters; i++) {
    const input = document.getElementById(`guess${currentTry}-letter${i}`);
    const guessedLetter = input.value.toLowerCase();
    const letterToGuess = wordToGuess[i - 1];

    // Game Logic

    if (guessedLetter === letterToGuess) {
      input.classList.add("in-place");
    } else if (wordToGuess.includes(guessedLetter) && guessedLetter !== "") {
      input.classList.add("not-in-place");
      successGuess = false;
    } else {
      input.classList.add("no");
      successGuess = false;
    }
  }
  // Check if the guess is correct
  if (successGuess) {
    message.innerHTML = `Congratulations! You've guessed the word!<button class="play-again" onclick="playAgain()">Play Again</button>`;
    message.style.display = "block";
    message.style.color = "green";
    let allTries = document.querySelectorAll(".inputs > div");
    allTries.forEach((tryRow) => {
      tryRow.classList.add("disabled-inputs");
    });

    checkButton.disabled = true;
  } else {
    message.innerHTML = "Try again!";
    message.style.display = "block";
    message.style.color = "red";
    currentTry++;
    if (currentTry > numberOfTries) {
      message.innerHTML = `Game Over! The word was "${wordToGuess.toUpperCase()}"<br><button class="play-again" onclick="playAgain()">Play Again</button>`;
      checkButton.disabled = true;
    } else {
      disableInputs();
    }
  }
}

function playAgain() {
  location.reload();
}

// Function to disable inputs of previous tries and enable current try
function disableInputs() {
  for (let i = 1; i <= numberOfTries; i++) {
    const row = document.querySelector(`.try${i}`);
    const inputs = row.querySelectorAll("input");

    if (i !== currentTry) {
      row.classList.add("disabled-inputs");
      inputs.forEach((input) => (input.disabled = true));
    } else {
      row.classList.remove("disabled-inputs");
      inputs.forEach((input) => (input.disabled = false));
    }
  }

  //Focus only once after loop
  const currentRow = inputContainer.children[currentTry - 1];
  const firstInput = currentRow.querySelector("input");
  firstInput.focus();
}

window.onload = function () {
  generateInput();
};
