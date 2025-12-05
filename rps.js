//ROCK PAPER SCISSORS - THEODINPROJECT//


function getComputerChoice() 
{
    //Initialise a variable that take a random number//
    const rand = Math.random();
    //Use conditional statements to return either rock, paper or scissors depending on the number//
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
    //Make user input their selection from either rock, paper or scissors//
    return string = prompt("Please enter Rock, Paper or Scissors: "); 
}   


//initialize score variables//
let humanScore = 0; 
let computerScore = 0; 


//Take two parameters for playRound to take user and computer choices as arguments// 
function playRound(humanChoice, computerChoice)
{
    if (humanChoice === computerChoice) {
            alert("It's a tie!");
        } else if (humanChoice === "Scissors" && computerChoice === "Paper") {
            alert("User wins!");
            humanScore++ 
        } else if (humanChoice === "Scissors" && computerChoice === "Rock") {
            alert("Computer wins!");
            computerScore++
        } else if (humanChoice === "Paper" && computerChoice === "Scissors") {
            alert("Computer wins!");
            computerScore++
        } else if (humanChoice === "Paper" && computerChoice === "Rock") {
            alert("User wins!");
            humanScore++
        } else if (humanChoice === "Rock" && computerChoice === "Scissors") {
            alert("User wins!");
            humanScore++
        } else if (humanChoice === "Rock" && computerChoice === "Paper") {
            alert("Computer wins!");
            computerScore++
        } else {
            alert("Try again");
        } 
}


//Get the choices from user & computer function and store them in variables//
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();


//Play the round with the new variables as arguments//
playRound(humanSelection, computerSelection);


//Write a new variable that calls playRound to play 5 times// 
//Increment user or computer score by 1 or 0 if tie every round//
//Once 5 rounds are finished determine who the winner is// 

function playGame() 
{
    for (let i = 0; i < 5; i++); 
    { 
        return playRound(); 
    }
}

    











