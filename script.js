function getComputerChoice(){
    const randomNumber = Math.floor(Math.random() * 3);
    if (randomNumber === 0){
        return "rock";
    } else if (randomNumber === 1){
        return "paper";
    } else {
        return "scissors";
    }
}

function getHumanChoice(){
    let possibleChoices = ["rock", "paper", "scissors"];
    let input;
    do{
        input = prompt("rock, paper or scissors?: ")
    } while (!possibleChoices.includes(input.toLocaleLowerCase()));
    return input;
}

console.log(getHumanChoice());