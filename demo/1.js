let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll(".choice");

const msg = document.querySelector("#msg");

const userScorePara =
    document.querySelector("#user-score");

const computerScorePara =
    document.querySelector("#computer-score");


// Computer Choice
const genComputerChoice = () => {

    const options = ["rock", "paper", "scissors"];

    const randomIndex =
        Math.floor(Math.random() * 3);

    return options[randomIndex];
};


// Draw Game
const drawGame = () => {

    console.log("Game was Draw.");

    msg.innerText =
        "Game Was Draw. Play Again.";

    msg.style.backgroundColor = "#081b31";
};


// Show Winner
const showWinner = (
    userWin,
    userChoice,
    computerChoice
) => {

    if (userWin) {

        console.log("You Win!");

        userScore++;

        // Score Update
        userScorePara.innerText = userScore;

        msg.innerText =
            `You Win! ${userChoice} beats ${computerChoice}`;

        msg.style.backgroundColor = "green";
    }

    else {

        console.log("You Lose!");

        computerScore++;

        // Score Update
        computerScorePara.innerText =
            computerScore;

        msg.innerText =
            `You Lose! ${computerChoice} beats ${userChoice}`;

        msg.style.backgroundColor = "red";
        
    }
};


// Main Game Function
const playGame = (userChoice) => {

    console.log("User Choice =", userChoice);

    const computerChoice =
        genComputerChoice();

    console.log(
        "Computer Choice =",
        computerChoice
    );

    // Draw
    if (userChoice === computerChoice) {

        drawGame();
    }

    else {

        let userWin = true;

        // Rock
        if (userChoice === "rock") {

            userWin =
                computerChoice === "paper"
                    ? false
                    : true;
        }

        // Paper
        else if (userChoice === "paper") {

            userWin =
                computerChoice === "scissors"
                    ? false
                    : true;
        }

        // Scissors
        else {

            userWin =
                computerChoice === "rock"
                    ? false
                    : true;
        }

        showWinner(
            userWin,
            userChoice,
            computerChoice
        );
    }
};


// Click Events
choices.forEach((choice) => {

    choice.addEventListener("click", () => {

        const userChoice =
            choice.getAttribute("id");

        playGame(userChoice);
    });
});