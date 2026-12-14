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
  const player1 = createPlayer("Player 1", "X");
  const player2 = createPlayer("Player 2", "O");

  let isGameOver = false;
  let activePlayer = player1;

  const playRound = (index) => {
    if (isGameOver) return;

    let result = Gameboard.addMark(index, activePlayer.getMarker());

    if (result === false) {
      return;
    } else if (result === true) {
      const board = Gameboard.getBoard();

      if (checkWinner(board)) {
        isGameOver = true;

        console.log(`${activePlayer.getName()} wins!`);
      } else if (!board.includes("")) {
        isGameOver = true;

        console.log(`It's a tie!`);
      } else {
        activePlayer = activePlayer === player1 ? player2 : player1;
      }
    }
  };

  const getActivePlayer = () => activePlayer;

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
    activePlayer = player1;
    isGameOver = false;
  };

  return {
    playRound,
    getActivePlayer,
    resetGame,
  };
})();
