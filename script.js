
let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    const randomNumber = Math.floor(Math.random() * 3);
    if (randomNumber === 0) {
        return "rock";
    } else if (randomNumber === 1) {
        return "paper";
    } else {
        return "scissors";
    }
}

function getHumanChoice() {
    const possibleChoices = ["rock", "paper", "scissors"];
    let input;
    do {
        input = prompt("rock, paper or scissors?: ").toLocaleLowerCase()
    } while (!possibleChoices.includes(input));
    return input;
}

function playRound(humanChoice, computerChoice) {
    const winOrder = ["scissors", "paper", "rock", "scissors"];
    const humanOrder = winOrder.indexOf(humanChoice);
    const computerOrder = winOrder.lastIndexOf(computerChoice);
    if (humanChoice === computerChoice) {
        console.log("It's a draw!");
    } else if (humanOrder + 1 === computerOrder) {
        console.log(makeWinnerString('Human', humanChoice, computerChoice));
    } else {
        console.log(makeWinnerString("Computer", computerChoice, humanChoice));
    }
    console.log(humanOrder, computerOrder);
}

function makeWinnerString(winner, winnerChoice, loserChoice) {
    return `${winner} wins! ${winnerChoice} defeats ${loserChoice}`
}

playRound('rock', 'paper');
playRound('scissors', 'scissors');
playRound('scissors', 'rock');
playRound('rock', 'scissors');
