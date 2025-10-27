const choices = ["ROCK", "PAPER", "SCISSORS"];
const playerresult = document.getElementById("playerresult");
const computerresult = document.getElementById("computerresult");
const result = document.getElementById("result");
const playerscoreresult = document.getElementById("playerscoreresult");
const computerscoreresult = document.getElementById("computerscoreresult");
let playerscore = 0;
let computerscore = 0;

function playGame(playerchoice) {
    const computerchoice = choices[Math.floor(Math.random() * 3)];
    let results = "";
    if (playerchoice === computerchoice) {
        results = "IT IS TIE!";
    } else {
        switch (playerchoice) {
            case "ROCK":
                results = (computerchoice === "SCISSORS") ? "YOU WIN!" : "YOU LOSE!";
                break;
            case "PAPER":
                results = (computerchoice === "ROCK") ? "YOU WIN!" : "YOU LOSE!";
                break;
            case "SCISSORS":
                results = (computerchoice === "PAPER") ? "YOU WIN!" : "YOU LOSE!";
                break;

        }
    }
    playerresult.textContent = `PLAYER:${playerchoice}`;
    computerresult.textContent = `COMPUTER:${computerchoice}`;
    result.textContent = results;
    result.classList.remove("greentxt", "redtxt");
    switch (results) {
        case "YOU WIN!":
            result.classList.add("greentxt");
            playerscore++;
            playerscoreresult.textContent = playerscore;
            break;
        case "YOU LOSE!":
            result.classList.add("redtxt");
            computerscore++;
            computerscoreresult.textContent = computerscore;
            break;
    }
}