playGame();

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
    return 0;
  } else if (humanChoice == "rock" && computerChoice == "scissors") {
    alert(
      `CONGRATS! you won this round ${humanChoice} beats ${computerChoice}`,
    );
    return 2;
  } else if (humanChoice == "scissors" && computerChoice == "paper") {
    alert(
      `CONGRATS! you won this round ${humanChoice} beats ${computerChoice}`,
    );
    return 2;
  } else if (humanChoice == "paper" && computerChoice == "rock") {
    alert(
      `CONGRATS! you won this round ${humanChoice} beats ${computerChoice}`,
    );
    return 2;
  } else {
    alert(`SORRY! You lost this round! ${computerChoice} beats ${humanChoice}`);
    return 1;
  }
}

function playRound() {
  let humanChoice = getHumanChoice();
  let computerChoice = getComputerChoice();
  console.log([humanChoice, computerChoice]);

  return gameWinner(humanChoice, computerChoice);
}

function playGame() {
  let round = 1;
  let HUMAN_SCORE = 0;
  let COMPUTER_SCORE = 0;

  while (round <= 5) {
    console.log(`this is round ${round}`);
    let gameOutcome = playRound();

    if (gameOutcome == 0) {
      COMPUTER_SCORE++;
    } else if (gameOutcome == 2) {
      HUMAN_SCORE++;
    }

    round++;
  }

  if (HUMAN_SCORE > COMPUTER_SCORE) alert("YOU BEAT THE COMPUTER");
  else alert("BOO! THE COMPUTER GAVE YOU BTA");
}
