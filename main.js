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

    let display_result = document.querySelector(".result");

    if (humanChoice == computerChoice){
        display_result.innerHTML = "Tie, " + options[humanChoice] + " and " + options[computerChoice];
    }
    else if (humanChoice === 0 && computerChoice === 1) {
        display_result.innerHTML = "You lose. Paper beats rock";
        computerScore++;
    }
    else if (humanChoice === 1 && computerChoice === 2) {
        display_result.innerHTML = "You lose. Scissors beats paper";
        computerScore++;
    }
    else if (humanChoice === 2 && computerChoice === 0){
        display_result.innerHTML = "You lose. Rock beats scissors";
        computerScore++;
    }
    else if (humanChoice === 0 && computerChoice === 2){
        display_result.innerHTML = "You win. Rock beats scissors";
        humanScore++;
    }
    else if (humanChoice === 2 && computerChoice === 1){
        display_result.innerHTML = "You win. Scissors beats paper";
        humanScore++;
    }
    else if (humanChoice === 1 && computerChoice === 0){
        display_result.innerHTML = "You win. Paper beats rock";
        humanScore++;
    }

    updateScore();
    if (humanScore === 5 || computerScore === 5){
        finalScore();
    }
}

function updateScore(){
    let score = document.querySelector(".score");
    score.innerHTML = "Score: " + humanScore + "-" + computerScore;
}

function finalScore() {
    let final = document.querySelector(".winner")
    if (humanScore < computerScore) {
        final.innerHTML = "You lose " + humanScore + "-" + computerScore;
    }
    else if (humanScore > computerScore){
        final.innerHTML = "You win " + humanScore + "-" + computerScore;
    }
    else {
        final.innerHTML = "Tie " + humanScore + "-" + computerScore;
    }
}

let humanScore = 0;
let computerScore = 0;


