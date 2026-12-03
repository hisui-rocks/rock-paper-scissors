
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



function makeWinnerString(winner, winnerChoice, loserChoice) {
    return `${winner} wins! ${winnerChoice} defeats ${loserChoice}`
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    function playRound(humanChoice, computerChoice) {
        const winOrder = ["scissors", "paper", "rock", "scissors"];
        const humanOrder = winOrder.indexOf(humanChoice);
        const computerOrder = winOrder.lastIndexOf(computerChoice);
        if (humanChoice === computerChoice) {
            return "It's a draw!";
        } else if (humanOrder + 1 === computerOrder) {
            return makeWinnerString('Human', humanChoice, computerChoice);
        } else {
            return makeWinnerString("Computer", computerChoice, humanChoice);
        }
    }
    while (humanScore < 5 && computerScore < 5) {
        const result = playRound(getHumanChoice(), getComputerChoice());
        console.log(result);
        if (result.includes("draw")) {
            continue;
        } else if (result.includes("Human")) {
            humanScore++;
        } else {
            computerScore++;
        }
    }
    if (humanScore === 5) {
        console.log("Human wins the match!");
    } else {
        console.log("Computer wins the match!");
    }
}

playGame();