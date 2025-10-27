const choice = ["rock", "paper", "scissors"];
const playerresult = document.getElementById("playerresult");
const computerresult = document.getElementById("computerresult");
const displayresult = document.getElementById("displayresult");
const playerscore = document.getElementById("playerscore");
const computerscore = document.getElementById("computerscore");
let playrscore = 0;
let compscore = 0;

function playGame(playerchoice) {
    const computerchoice = choice[Math.floor(Math.random() * 3)];
    let result = "";
    if (playerchoice === computerchoice) {
        result = "IT IS TIE!😏";
    } else {
        switch (playerchoice) {
            case "rock":
                result = (computerchoice === "scissors") ? "you win!😂" : "you lose!😔";
                break;
            case "paper":
                result = (computerchoice === "rock") ? "you win!😂" : "you lose!😔";
                break;
            case "scissors":
                result = (computerchoice === "paper") ? "you win!😂" : "you lose!😔";
                break;
        }
    }
    playerresult.textContent = `player:${playerchoice}`;
    computerresult.textContent = `computer:${computerchoice}`;
    displayresult.textContent = result;
    displayresult.classList.remove("greentxt", "redtxt");
    switch (result) {
        case "you win!😂":
            playrscore++;
            playerscore.textContent = playrscore;
            displayresult.classList.add("greentxt");
            break;
        case "you lose!😔":
            compscore++;
            computerscore.textContent = compscore
            displayresult.classList.add("redtxt");
            break;
    }
}