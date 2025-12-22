//ROCK PAPER SCISSORS - THEODINPROJECT//


function getComputerChoice() 
{
    //Initialise a variable that takes a random number//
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

//Write a new variable that calls playRound to play 5 times// 
//Increment user or computer score by 1 or 0 if tie every round//
//Once 5 rounds are finished determine who the winner is// 

function playGame() 
{

    //initialize score variables//
    let humanScore = 0; 
    let computerScore = 0; 

    //Take two parameters for playRound to take user and computer choices as arguments// 
    function playRound(humanChoice, computerChoice)
    {
        do {

            if (humanChoice === "Scissors" && computerChoice === "Paper") 
            {
                    return alert("User wins!"),
                    humanScore++
            } 
            else if (humanChoice === "Scissors" && computerChoice === "Rock") 
            {
                    return alert("Computer wins!"),
                    computerScore++
            }  
            else if (humanChoice === "Paper" && computerChoice === "Scissors") 
            {
                    return alert("Computer wins!"),
                    computerScore++
            } 
            else if (humanChoice === "Paper" && computerChoice === "Rock") 
            {
                    return alert("User wins!"),
                    humanScore++
            } 
            else if (humanChoice === "Rock" && computerChoice === "Scissors") 
            {
                    return alert("User wins!"),
                    humanScore++
            } 
            else if (humanChoice === "Rock" && computerChoice === "Paper") 
            {
                    return alert("Computer wins!"),
                    computerScore++
            }
            else if (humanChoice === computerChoice) 
            {
                    return alert("It's a tie!");
            } 
            else 
            {
                    return alert("Try again");
            } 
        } while (humanChoice !== "Scissors", "Paper", "Rock");
    }

    //Make a function that makes sure that the user's input is corrected to either "Rock", "Paper" or "Scissors"//

    function capitalize(string) 
    {
        const firstLetter = string.charAt(0).toUpperCase();

        const restOfString = string.slice(1).toLowerCase();

        return firstLetter + restOfString;
    }

    //Get the choices from user & computer function and store them in variables//
    for (let i = 0; i <= 5; i++)
    {
        let humanSelection = capitalize(getHumanChoice());

        let computerSelection = getComputerChoice();

        playRound(humanSelection, computerSelection);
    
    }

    console.log(humanScore);
    
    console.log(computerScore);  

    //Alert the winner//
    if (humanScore < computerScore) {
    alert("Computer wins the game!");
    } else if (computerScore < humanScore) {
    alert("User wins the game!");
    } else {
    alert("It's a tie game!");
    }


}

let output = playGame();
console.log(output);













