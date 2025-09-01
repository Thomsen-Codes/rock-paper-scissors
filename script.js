//This function generates a random number between 1 and 3 and for each number it outputs either rock paper or scissors
function getComputerChoice() {
  let randomNumber = Math.floor(Math.random() * 3) + 1;
  if (randomNumber === 1) {
    return "Rock";
  } else if (randomNumber === 2) {
    return "Paper";
  } else return "Scissors";
}
