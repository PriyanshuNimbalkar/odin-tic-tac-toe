const Gameboard = (function () {
  let grid = ["", "", "", "", "", "", "", "", ""];

  const addMark = (index, marker) => {
    if (
      typeof index === "number" &&
      index >= 0 &&
      index <= 8 &&
      grid[index] === ""
    ) {
      grid[index] = marker;
      return true;
    } else {
      return false;
    }
  };

  const getBoard = () => [...grid];

  const reset = () => {
    grid = ["", "", "", "", "", "", "", "", ""];
  };

  return {
    addMark,
    getBoard,
    reset,
  };
})();

function createPlayer(name, marker) {
  const getName = () => name;
  const getMarker = () => marker;

  return {
    getName,
    getMarker,
  };
}

const GameController = (function () {
  const player1 = createPlayer("First Player", "X");
  const player2 = createPlayer("Second Player", "O");

  let isGameOver = false;
  let activePlayer = player1;
  let gameStatus = `${player1.getName()}'s turn (${player1.getMarker()})`;

  const playRound = (index) => {
    if (isGameOver) return;

    let result = Gameboard.addMark(index, activePlayer.getMarker());

    if (result === false) {
      return;
    } else if (result === true) {
      const board = Gameboard.getBoard();

      if (checkWinner(board)) {
        isGameOver = true;

        gameStatus = `${activePlayer.getName()} wins! 🎉 Click Restart.`;
      } else if (!board.includes("")) {
        isGameOver = true;

        gameStatus = `It's a tie! Click Restart.`;
      } else {
        activePlayer = activePlayer === player1 ? player2 : player1;

        gameStatus = `${activePlayer.getName()}'s turn (${activePlayer.getMarker()})`;
      }
    }
  };

  const getActivePlayer = () => activePlayer;
  const getStatus = () => gameStatus;

  const winConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const checkWinner = (board) => {
    for (const [a, b, c] of winConditions) {
      if (board[a] !== "" && board[a] === board[b] && board[b] === board[c]) {
        return true;
      }
    }
    return false;
  };

  const resetGame = () => {
    Gameboard.reset();
    gameStatus = `${player1.getName()}'s turn (${player1.getMarker()})`;
    activePlayer = player1;
    isGameOver = false;
  };

  return {
    playRound,
    getActivePlayer,
    resetGame,
    getStatus,
  };
})();

const DisplayController = (function () {
  const boardDiv = document.querySelector("#board");
  const statusDiv = document.querySelector("#status");
  const restartBtn = document.querySelector("#restart-btn");

  const render = () => {
    boardDiv.innerHTML = "";

    Gameboard.getBoard().forEach((mark, index) => {
      const cellBtn = document.createElement("button");

      cellBtn.dataset.index = index;
      cellBtn.textContent = mark;
      cellBtn.classList.add("cell-btn");

      boardDiv.appendChild(cellBtn);
    });

    statusDiv.textContent = `${GameController.getStatus()}`;
  };

  render();

  boardDiv.addEventListener("click", (e) => {
    const index = e.target.dataset.index;
    if (index === undefined) return;

    GameController.playRound(Number(index));
    render();
  });

  restartBtn.addEventListener("click", (e) => {
    GameController.resetGame();
    render();
  });
})();
