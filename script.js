//This function generates a random number between 1 and 3 and for each number it outputs either rock paper or scissors
function getComputerChoice() {
  let randomNumber = Math.floor(Math.random() * 3);
  if (randomNumber === 0) {
    return "Rock";
  } else if (randomNumber === 1) {
    return "Paper";
  } else return "Scissors";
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
