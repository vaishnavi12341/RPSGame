let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genCompChoice =() => {
    const options = ["rock","paper","scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};

const drawGame = () => {
    console.log("Game was draw!");
    msg.innerText = " Game draw!, Play again.";
    msg.style.backgroundColor = "skyblue";
};

const showWinner = (userWin , userChoice, compChoice) => {
    if(userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        console.log("You win the game!");
        msg.innerText = `You win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "orange";
    } else {
        compScore++;
        compScorePara.innerText = compScore;
        console.log("You lose the game!");
        msg.innerText = `You Lose! ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "black";
    }
};

const playGame = (userChoice) => {
    console.log("user choice =",userChoice);
    //generate comp choice
    const compChoice = genCompChoice();
    console.log("computer choice =",compChoice);

    if(userChoice === compChoice) {
        //draw game
        drawGame();
    } else {
        let userWin = true;
        if(userChoice === "rock"){
            //for comp- scissors, paper remains
            userWin = compChoice === "paper" ? false : true;
        } else if(userChoice === "paper"){
            //for comp - rock, scissors remains
            userWin = compChoice === "scissors" ? false : true;
        } else {
            // for comp - rock, scissors remains
            userWin = compChoice === "rock" ? false: true;
        }
        showWinner(userWin, userChoice, compChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});