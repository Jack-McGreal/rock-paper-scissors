let humanScore = 0;
let computerScore = 0;

const resultsDiv = document.querySelector("#results");


const rockButton = document.querySelector('#rock');
console.log(rockButton)
rockButton.addEventListener("click", function() {
const roundResult = playRound("rock", GetComputerChoice());
if (humanScore === 5) {
        resultsDiv.textContent = "you won";
    }
    else if (computerScore === 5) {
        resultsDiv.textContent = "puter won";
    }
    else {
        resultsDiv.textContent = `Result: ${roundResult}. Men: ${humanScore}. Puters: ${computerScore}`;
    }
});

const paperButton = document.querySelector('#paper');
paperButton.addEventListener("click", () => {
    const roundResult = playRound("paper", GetComputerChoice());
    if (humanScore === 5) {
        resultsDiv.textContent = "you won";
    }
    else if (computerScore === 5) {
        resultsDiv.textContent = "puter won";
    }
    else {
        resultsDiv.textContent = `Result: ${roundResult}. Men: ${humanScore}. Puters: ${computerScore}`;
    }
});
    
const scissorsButton = document.querySelector("#scissors");
scissorsButton.addEventListener("click", () => {
    const roundResult = playRound("scissors", GetComputerChoice());
    if (humanScore === 5) {
        resultsDiv.textContent = "you won";
    }
    else if (computerScore === 5) {
        resultsDiv.textContent = "puter won";
    }
    else {
        resultsDiv.textContent = `Result: ${roundResult}. Men: ${humanScore}. Puters: ${computerScore}`;
    }
});

function GetComputerChoice() {
    let number = Math.random()
    if (number <1/3)
        return 'rock';
    else if (number <2/3)
        return 'paper';
    else
        return 'scissors';
}
/*console.log(GetComputerChoice())*/


function playRound(humanSelection, computerSelection) {
    const humanChoice  = humanSelection.toLowerCase();
    const computerChoice = computerSelection.toLowerCase();
    if (humanChoice === computerChoice) {
     return 'same';
    } 
    else if (humanChoice === 'rock' && computerChoice === 'scissors') {
    humanScore++;
     return 'win'; 
    } 
    else if (humanChoice === 'paper' && computerChoice === 'rock') {    
    humanScore++;
    return 'win';
    }
    else if (humanChoice === 'scissors' && computerChoice === 'paper') {        
    humanScore++;
    return 'win';       
    }   
    else {
    computerScore++;
    return 'lose';
    }
}    
    /*console.log(playRound(GetHumanChoice(), GetComputerChoice()));
    console.log(playRound(GetHumanChoice(), GetComputerChoice()));
    console.log(playRound(GetHumanChoice(), GetComputerChoice()));
    console.log(playRound(GetHumanChoice(), GetComputerChoice()));
    console.log(playRound(GetHumanChoice(), GetComputerChoice()));*/

    /*
    if (humanScore > computerScore) {
        return "you did it mate!"
    }
    else if (computerScore > humanScore) {
        return "how could you lose to a computer? :C"
    }
    else {
        return "its a tie"
    }
    */

//console.log(playGame())
