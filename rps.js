//Rock Paper Scissors//


function getComputerChoice() 
{
    const rand = Math.random();
    if (rand < 0.33) {
        return ("Rock");
    }
    else if (rand < 0.66) {
        return ("Paper");
    }
    else {
        return ("Scissors");
    }
}


function getHumanChoice() 
{
    return string = prompt("Please enter Rock, Paper or Scissors: "); 
}   


let humanScore = 0;
let computerScore = 0; 


function playRound(humanChoice, computerChoice)
{

    if ((humanChoice == "Rock") && (computerChoice == "Scissors")) {
        alert("Player wins!");
        humanScore = humanScore + 1; 
    }
    else if ((humanChoice == "Paper") && (computerChoice == "Scissors")) { 
        alert("Player loses!");
        computerScore = computerScore + 1; 
    }
    else if ((humanChoice == "Scissors") && (computerChoice == "Rock")) {
        alert("Player loses!");
        computerScore = computerScore + 1;
    }
    else if ((computerChoice == "Paper") && (humanChoice == "Rock")) {
        alert("Player wins!"); 
        humanScore = humanScore + 1;
    }
    else if ((computerChoice == "Scissors") && (humanChoice == "Rock")) {
        alert("Player wins!"); 
        humanScore = humanScore + 1; 
    }
    else if ((computerChoice == "Rock") && (humanChoice == "Paper")) {
        alert("Player loses!");
        computerScore = computerScore + 1;
    }
    else if (humanChoice == computerChoice) {
        alert("It's a tie!");
    }
    else {
        alert("Try again!");
    }
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();


function playGame() 
{
    let i; 

    for (i = 1; i <= 5; i++) {
        playRound();
    }

    if((i = 5) && (computerScore > humanScore))
    {
        alert("Computer wins the game!");
    }
    else if ((i = 5) && (humanScore > computerScore)) 
    {
        alert("Player wins the game!");
    }
}

let output = playGame(humanSelection, computerSelection); 

console.log(output);

