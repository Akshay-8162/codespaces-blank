function getUserValue() {
    let value = prompt("enter your value -");
    return value;
}
function getCompValue() {
    let value = Math.random()
    console.log(value)
    if (value < 0.3) {
        return "rock";
    }
    else if (value <= 0.6 && value >= 0.3) {
        return "paper"
    }
    else if (value <= 1 && value > 0.6) {
        return "scissor"
    }
}
// console.log(getCompValue());
let gameCounter = 0;
let userWinCounter = 0;
let compWinCounter = 0;
function playRound() {
    
        let value = getUserValue();
        let compValue = getCompValue();
        if (value == compValue) {
            return console.log("tie");
        }
        if (value == "paper" && compValue == "rock") {
            userWinCounter++;
            return console.log("user wins!")
        }
        if (value == "paper" && compValue == "scissor") {
            compWinCounter++;
            return console.log("user loses!")
        }
        if (value == "rock" && compValue == "paper") {
            compWinCounter++;
            return console.log("user loses!")
        }
        if (value == "rock" && compValue == "scissor") {
            userWinCounter++;
            return console.log("user wins!")
        }
        if (value == "scissor" && compValue == "paper") {
            userWinCounter++;
            return console.log("user wins!")
        }
        if (value == "scissor" && compValue == "rock") {
            compWinCounter++;
            return console.log("user loses!")
        }
}
while(gameCounter<5) {
    playRound();
    gameCounter++;
    if (gameCounter == 5){
        userWinCounter>compWinCounter? console.log("User is the champion!") : console.log("Terminator!")
    } 
}