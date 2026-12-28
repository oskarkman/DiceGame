//Variables
let roundScore = 0;
let totalScore = 0;
let diceRoll = 0;
let currentRound = 1;
let rollCount = 0;
let gameOver = false;
let playerName = "";
let roundsPerGame = 5;
let roundsCompleted = 0;



//DOM
const rollDiceButton = document.getElementById("rollDiceButton");
const saveButton = document.getElementById("saveScore");
const roundScoreElement = document.getElementById("roundScore");
const totalScoreElement = document.getElementById("totalScore");
const diceResultElement = document.getElementById("diceResult");
const playerNameInput = document.getElementById("playerName");
const submitButton = document.getElementById("submitScore");
const statusText = document.getElementById("status");
const scoreboardElement = document.getElementById("scoreboard");




//Event Listeners
rollDiceButton.addEventListener("click", () => {
  diceRoll = Math.floor(Math.random() * 6) + 1;

  rollCount++;

  diceResultElement.textContent = "Dice roll: " + diceRoll;

  if (diceRoll === 1) {
    roundScore = 0;
    roundScoreElement.textContent = "Round Score: " + roundScore;
    roundsCompleted++;
    if (roundsCompleted >= roundsPerGame){
      endGame();
    }
  } else {
    roundScore = roundScore + diceRoll;
    roundScoreElement.textContent = "Round Score: " + roundScore;
  }
});


submitButton.addEventListener("click", async () => {
  submitButton.disabled = true;
  statusText.innerText = "Submitting...";

  let success = await submitScore(playerNameInput.value, totalScore);

  if (success) {
    statusText.innerText = "Score successfully submitted!";
    showScoreboard();
    newGame();
  } else {
    statusText.innerText = "Could not submit score. Try again.";
    submitButton.disabled = false;
  }
});

saveButton.addEventListener("click", () => {

  totalScore = totalScore + roundScore;

  roundScore = 0;

  totalScoreElement.textContent = "Total Score: " + totalScore;
  roundScoreElement.textContent = "Round Score: " + roundScore;

  currentRound++;

  roundsCompleted++;
  if (roundsCompleted >= roundsPerGame){
    endGame();
  }
});


//Page Loads




// Functions
async function showScoreboard() {
  let scoreboardData = await getScoreboard();

  scoreboardElement.innerText = "";

  if (scoreboardData === null) {
    scoreboardElement.innerText = "Could not load scoreboard.";
    return;
  }

  scoreboardData.forEach((score) => {
    scoreboardElement.innerText += score.name + "'s score: " + score.score + "\n";
  });
}


async function getScoreboard() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Could not retrieve scores.");
    }

    const scores = await response.json();

    // Sort from highest to lowest.
    scores.sort((a, b) => b.score - a.score);

    return scores;

  } catch (error) {
    console.error(error.message);
    return null;
  }
}

function endGame(){
  diceResultElement.textContent = "Game Over!";
  rollDiceButton.hidden = true;
  saveButton.hidden = true;
}

function newGame(){
  roundScore = 0;
  totalScore = 0;
  diceRoll = 0;
  currentRound = 1;
  rollCount = 0;
  gameOver = false;
  roundsCompleted = 0;
  diceResultElement.textContent = "Dice roll: -";
  roundScoreElement.textContent = "Round Score: 0";
  totalScoreElement.textContent = "Total Score: 0";
  playerNameInput.value = "";
  rollDiceButton.hidden = false;
  saveButton.hidden = false;
  submitButton.disabled = false;
}
