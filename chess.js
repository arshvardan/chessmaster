
const game = new Chess();
const board = document.getElementById("chessBoard");

let selectedSquare = null;

function createBoard() {
    board.innerHTML = "";

    const position = game.board();

    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {

            const square = document.createElement("div");
            const squareName =
                "abcdefgh"[col] + (8 - row);

            square.className =
                (row + col) % 2 === 0 ? "light" : "dark";

            const piece = position[row][col];

            if (piece) {
                const symbols = {
                    wp: "♙", wr: "♖", wn: "♘",
                    wb: "♗", wq: "♕", wk: "♔",
                    bp: "♟", br: "♜", bn: "♞",
                    bb: "♝", bq: "♛", bk: "♚"
                };

                square.textContent =
                    symbols[piece.color + piece.type];
            }

            if (selectedSquare === squareName) {
                square.classList.add("selected");
            }

            square.addEventListener("click", () => {
                if (selectedSquare === null) {
                    if (piece && piece.color === game.turn()) {
                        selectedSquare = squareName;
                        createBoard();
                    }
                } else {
                    const move = game.move({
                        from: selectedSquare,
                        to: squareName,
                        promotion: "q"
                    });

                    selectedSquare = null;

                    if (move) {
                        createBoard();
                        showStatus();
                    } else {
                        if (piece && piece.color === game.turn()) {
                            selectedSquare = squareName;
                        }
                        createBoard();
                    }
                }
            });

            board.appendChild(square);
        }
    }
}

function showStatus() {
    const status = document.getElementById("status");

    if (game.in_checkmate()) {
        status.textContent = "Checkmate! Game Over";
    } else if (game.in_draw()) {
        status.textContent = "Game Draw!";
    } else if (game.in_check()) {
        status.textContent = "Check!";
    } else {
        status.textContent =
            game.turn() === "w" ? "White's Turn" : "Black's Turn";
    }
}

createBoard();
showStatus();
function newGame() {
    game.reset();
    selectedSquare = null;
    createBoard();
    showStatus();
}