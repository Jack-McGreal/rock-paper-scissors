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

function GetHumanChoice() {
    let turn = prompt('whats your choice?')
    return turn;
}
/*console.log(GetHumanChoice())*/

function playGame () {
    let humanScore = 0;
    let computerScore = 0;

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
    console.log(playRound(GetHumanChoice(), GetComputerChoice()));
    console.log(playRound(GetHumanChoice(), GetComputerChoice()));
    console.log(playRound(GetHumanChoice(), GetComputerChoice()));
    console.log(playRound(GetHumanChoice(), GetComputerChoice()));
    console.log(playRound(GetHumanChoice(), GetComputerChoice()));

    if (humanScore > computerScore) {
        return "you did it mate!"
    }
    else if (computerScore > humanScore) {
        return "how could you lose to a computer? :C"
    }
    else {
        return "its a tie"
    }
}

console.log(playGame())
