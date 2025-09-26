function getComputerChoice() {
    let choice = Math.floor(Math.random() * 3);
    let options = ["rock", "paper", "scissors"];
    return options[choice];
}

function getHumanChoice() {
    let choice = prompt("What is your move? e.g. rock, paper, or scissors");
    return choice;
}

function playRound(humanChoice, computerChoice){
    humanChoice = humanChoice.toLowerCase();
    computerChoice = computerChoice.toLowerCase();
    
}
let humanScore = 0;
let computerScore = 0;

