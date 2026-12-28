//Variables
let roundScore = 0;
let totalScore = 0;
let diceRoll = 0;
let currentRound = 1;
let rollCount = 0;
let gameOver = false;
let playerName = "";



//DOM   jag switchade till const här Viktor
const rollDiceButton = document.getElementById("rollDiceButton");
const saveButton = document.getElementById("saveScore");
const roundScoreElement = document.getElementById("roundScore");
const totalScoreElement = document.getElementById("totalScore");
const diceResultElement = document.getElementById("diceResult");
const playerNameInput = document.getElementById("playerName");
const submitButton = document.getElementById("submitScore");
const statusText = document.getElementById("status");




//Event Listeners
rollDiceButton.addEventListener("click", () => {
  diceRoll = Math.floor(Math.random() * 6) + 1;

  rollCount++;

  diceResultElement.textContent = "Dice roll: " + diceRoll;

  console.log(diceRoll);
});


submitButton.addEventListener("click", async () => {
  submitButton.disabled = true;
  statusText.innerText = "Submitting...";

  let success = await submitScore(playerNameInput.value, totalScore);

  if (success) {
    statusText.innerText = "Score successfully submitted!";
  } else {
    statusText.innerText = "Could not submit score. Try again.";
    submitButton.disabled = false;
  }
});

//Page Loads





// Functions




