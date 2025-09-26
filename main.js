function getComputerChoice() {
    let choice = Math.floor(Math.random() * 3);
    return choice;
}

function getHumanChoice() {
    let choice = prompt("What is your move? e.g. rock, paper, or scissors");
    return choice;
}

function playRound(humanChoice, computerChoice){
    humanChoice = humanChoice.toLowerCase();

    let options = ["rock", "paper", "scissors"];
    for (let i = 0; i < options.length; i++){
        if (humanChoice == options[i]){
            humanChoice = i;
            console.log(humanChoice);
        }
    }
    console.log(computerChoice);

    if (humanChoice == computerChoice){
        console.log("Tie, " + options[humanChoice] + " and " + options[computerChoice]);
    }
    else if (humanChoice === 0 && computerChoice === 1) {
        console.log("You lose. Paper beats rock");
        computerScore++;
    }
    else if (humanChoice === 1 && computerChoice === 2) {
        console.log("You lose. Scissors beats paper");
        computerScore++;
    }
    else if (humanChoice === 2 && computerChoice === 0){
        console.log("You lose. Rock beats scissors");
        computerScore++;
    }
    else if (humanChoice === 0 && computerChoice === 2){
        console.log("You win. Rock beats scissors");
        humanScore++;
    }
    else if (humanChoice === 2 && computerChoice === 1){
        console.log("You win. Scissors beats paper");
        humanScore++;
    }
    else if (humanChoice === 1 && computerChoice === 0){
        console.log("You win. Paper beats rock");
        humanScore++;
    }

}

let humanScore = 0;
let computerScore = 0;

function playGame() {

    for (let i = 0; i < 5; i++){
        playRound(getHumanChoice(), getComputerChoice());
    }

    if (humanScore < computerScore) {
        console.log("You lose " + humanScore + "-" + computerScore);
    }
    else if (humanScore > computerScore){
        console.log("You win " + humanScore + "-" + computerScore);
    }
    else {
        console.log("Tie " + + humanScore + "-" + computerScore);
    }
}

playGame();
