// //This function generates a random number between 1 and 3 and for each number it outputs either rock paper or scissors
// function getComputerChoice() {
//   let randomNumber = Math.floor(Math.random() * 3);
//   if (randomNumber === 0) {
//     return "rock";
//   } else if (randomNumber === 1) {
//     return "paper";
//   } else return "scissors";
// }

// //This function gets the user input
// function getHumanChoice() {
//   let humanChoice = prompt(
//     "Choose either: rock, paper, scissors"
//   ).toLowerCase();
//   if (
//     humanChoice === "rock" ||
//     humanChoice === "paper" ||
//     humanChoice === "scissors"
//   ) {
//     return humanChoice;
//   } else {
//     alert("Terrible choice");
//     return getHumanChoice();
//   }
// }

// //have five rounds for the game
// function playGame() {
//   //Declare the players score variable
//   let humanScore = 0;
//   let computerScore = 0;

//   function playRound(humanChoice, computerChoice) {
//     console.log(`Human picked:`, humanChoice);
//     console.log(`Computer picked:`, computerChoice);

//     if (humanChoice === computerChoice) {
//       console.log(`Its a tie`);
//     } else if (
//       (humanChoice === "rock" && computerChoice === "scissors") ||
//       (humanChoice === "paper" && computerChoice === "rock") ||
//       (humanChoice === "scissors" && computerChoice === "paper")
//     ) {
//       humanScore++;

//       console.log(`You win!`);
//     } else {
//       computerScore++;
//       console.log(`Computer wins!`);
//     }
//   }

//   for (let i = 0; i < 5; i++) {
//     let humanChoice = getHumanChoice();
//     let computerChoice = getComputerChoice();
//     playRound(humanChoice, computerChoice);
//   }

//   console.log(`Final scores: Human: ${humanScore}, Computer ${computerScore}`);
//   if (humanScore > computerScore) {
//     console.log(`Human wins with ${humanScore} points`);
//   } else if (humanScore < computerScore) {
//     console.log(`Computer wins! with: ${computerScore} points`);
//   } else {
//     console.log(`Its a tie!`);
//   }
// }
// //playGame();

//get all variable
let locked = false;
let userScore = 0;
let computerScore = 0;
let userScore_span = document.querySelector("#user-score");
let computerScore_span = document.querySelector("#computer-score");
let userChoice_span = document.querySelector(".user-choice");
let computerChoice_span = document.querySelector(".computer-choice");
const scoresBoard_div = document.querySelector(".scores-board");
const result_p = document.querySelector(".results > p");
const buttons = document.querySelectorAll(".choices .choice");

const options = ["Rock", "Paper", "Scissors"];
function main() {
  //get human choice
  function getHumanChoice() {
    buttons.forEach((each, index) => {
      each.addEventListener("click", () => {
        if (locked) return;
        game(options[index]);
      });
    });
  }
  getHumanChoice();

  //let us get the computer choice
  function getComputerChoice() {
    let computerChoice = Math.floor(Math.random() * 3);
    return options[computerChoice];
  }

  //This is the game logic
  function game(user) {
    const computer = getComputerChoice();
    switch (user + computer) {
      case `PaperRock`:
      case `ScissorsPaper`:
      case `RockScissors`:
        win(user, computer);
        break;
      case `RockPaper`:
      case `PaperScissors`:
      case `ScissorsRock`:
        lose(user, computer);
        break;
      case `PaperPaper`:
      case `RockRock`:
      case `ScissorsScissors`:
        draw(user, computer);
        break;
    }
  }

  //this function runs when we have a winner!
  function win(user, computer) {
    userScore++;
    userScore_span.textContent = userScore;
    userChoice_span.textContent = `You picked: ${user}`;
    computerChoice_span.textContent = `Computer picked: ${computer}`;
    result_p.textContent = `${user} beats ${computer}`;
    console.log(`${user} beats ${computer}`);
    console.log(`${user} beats ${computer}`);
    checkWinner();
  }

  function lose(user, computer) {
    computerScore++;
    userChoice_span.textContent = `You picked: ${user}`;
    computerChoice_span.textContent = `Computer picked: ${computer}`;
    computerScore_span.textContent = computerScore;
    result_p.textContent = `${computer} beats ${user}`;
    console.log(`${computer} beats ${user}`);
    checkWinner();
  }

  function draw(user, computer) {
    userChoice_span.textContent = `You picked: ${user}`;
    computerChoice_span.textContent = `Computer picked: ${computer}`;
    result_p.textContent = "Its a tie";
    console.log(`${user} is same as ${computer}`);
  }

  //This function checks teh winner and restarts the game when one player reaches 5 points
  function checkWinner() {
    if (userScore === 5 || computerScore === 5) {
      if (userScore === 5) {
        result_p.textContent = `You beat the Clanker!!!`;
      } else {
        result_p.textContent = `The Clanker won!!!`;
      }
      locked = true;

      setTimeout(() => {
        userScore = 0;
        computerScore = 0;
        userScore_span.textContent = userScore;
        computerScore_span.textContent = computerScore;
        result_p.textContent = "New game. Pick your move!";
        userChoice_span.textContent = ``;
        computerChoice_span.textContent = "";
        locked = false;
      }, 3000);
    }
  }
}

main();
