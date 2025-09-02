//This function generates a random number between 1 and 3 and for each number it outputs either rock paper or scissors
function getComputerChoice() {
  let randomNumber = Math.floor(Math.random() * 3);
  if (randomNumber === 0) {
    return "rock";
  } else if (randomNumber === 1) {
    return "paper";
  } else return "scissors";
}

//This function gets the user input
function getHumanChoice() {
  let humanChoice = prompt(
    "Choose either: rock, paper, scissors"
  ).toLowerCase();
  if (
    humanChoice === "rock" ||
    humanChoice === "paper" ||
    humanChoice === "scissors"
  ) {
    return humanChoice;
  } else {
    alert("Terrible choice");
    return getHumanChoice();
  }
}

//have five rounds for the game
function playGame() {
  //Declare the players score variable
  let humanScore = 0;
  let computerScore = 0;

  function playRound(humanChoice, computerChoice) {
    console.log(`Human picked:`, humanChoice);
    console.log(`Computer picked:`, computerChoice);

    if (humanChoice === computerChoice) {
      console.log(`Its a tie`);
    } else if (
      (humanChoice === "rock" && computerChoice === "scissors") ||
      (humanChoice === "paper" && computerChoice === "rock") ||
      (humanChoice === "scissors" && computerChoice === "paper")
    ) {
      humanScore++;

      console.log(`You win!`);
    } else {
      computerScore++;
      console.log(`Computer wins!`);
    }
  }

  for (let i = 0; i < 5; i++) {
    let humanChoice = getHumanChoice();
    let computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
  }

  console.log(`Final scores: Human: ${humanScore}, Computer ${computerScore}`);
  if (humanScore > computerScore) {
    console.log(`Human wins with ${humanScore} points`);
  } else if (humanScore < computerScore) {
    console.log(`Computer wins! with: ${computerScore} points`);
  } else {
    console.log(`Its a tie!`);
  }
}
playGame();
