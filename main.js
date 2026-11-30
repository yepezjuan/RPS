console.log(playRound());

const HUMAN_SCORE = 0;
const COMPUTER_SCORE = 0;

function getComputerChoice() {
  let randomInt = Math.floor(Math.random() * 3);
  let choice = "";

  if (randomInt == 0) choice = "rock";
  else if (randomInt == 1) choice = "scissors";
  else choice = "paper";
  return choice;
}

function getHumanChoice() {
  let humanChoice = prompt("Whats your move? ROCK, PAPER, SCISSORS");

  humanChoice = humanChoice.toLocaleLowerCase();
  return humanChoice;
}

function gameWinner(humanChoice, computerChoice) {
  if (humanChoice == computerChoice) {
    alert("WHA WHA its a tie");
  } else if (humanChoice == "rock" && computerChoice == "scissors") {
    alert("CONGRATS! you won");
  } else if (humanChoice == "scissors" && computerChoice == "paper") {
    alert("CONGRATS! you won");
  } else if (humanChoice == "paper" && computerChoice == "rock") {
    alert("CONGRATS! you won");
  } else alert(`SORRY! You lost! ${computerChoice} beats ${humanChoice}`);
}

function playRound() {
  let humanChoice = getHumanChoice();
  let computerChoice = getComputerChoice();
  console.log([humanChoice, computerChoice]);

  gameWinner(humanChoice, computerChoice);
}
