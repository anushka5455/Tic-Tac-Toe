let boxes = document.querySelectorAll(".box");
let message = document.querySelector("#message");
let resetButton = document.querySelector("#reset");

let currentPlayer = "X";
let gameOver = false;

let winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

for (let i = 0; i < boxes.length; i++) {
    boxes[i].addEventListener("click", function () {
        if (boxes[i].textContent === "" && gameOver === false) {
            boxes[i].textContent = currentPlayer;
            checkWinner();

            if (gameOver === false) {
                if (currentPlayer === "X") {
                    currentPlayer = "O";
                } else {
                    currentPlayer = "X";
                }
                message.textContent = "Player " + currentPlayer + "'s turn";
            }
        }
    });
}

function checkWinner() {
    for (let i = 0; i < winningCombinations.length; i++) {
        let a = winningCombinations[i][0];
        let b = winningCombinations[i][1];
        let c = winningCombinations[i][2];

        if (boxes[a].textContent !== "" &&
            boxes[a].textContent === boxes[b].textContent &&
            boxes[b].textContent === boxes[c].textContent) {
            message.textContent = "Player " + currentPlayer + " wins!";
            gameOver = true;
            return;
        }
    }

    let boardIsFull = true;
    for (let i = 0; i < boxes.length; i++) {
        if (boxes[i].textContent === "") {
            boardIsFull = false;
        }
    }

    if (boardIsFull === true) {
        message.textContent = "It's a draw!";
        gameOver = true;
    }
}

resetButton.addEventListener("click", function () {
    for (let i = 0; i < boxes.length; i++) {
        boxes[i].textContent = "";
    }

    currentPlayer = "X";
    gameOver = false;
    message.textContent = "Player X's turn";
});
