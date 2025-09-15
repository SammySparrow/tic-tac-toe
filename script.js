const gameBoard = (function () {
  let board = [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ];

  const getBoard = () => board;

  const validMoveCheck = (row, col) => {
    if (board.at(row).at(col) != 0) {
      return true;
    }
  };

  const placeMarker = (row, col, marker) =>
    board.at(row).splice(col, 1, marker);

  const winCondition = (marker) => {
    // If every index in any given array matches the current players marker
    for (let i of board) {
      if (i.every((x) => x == marker)) {
        return true;
      }
    }

    // If marker is found in the same index in all three rows
    for (let i = 0; i < 3; i++) {
      if (
        board.at(0).at(i) == marker &&
        board.at(1).at(i) == marker &&
        board.at(2).at(i) == marker
      ) {
        return true;
      }
    }

    // Diagonals
    if (
      (board.at(0).at(0) == marker &&
        board.at(1).at(1) == marker &&
        board.at(2).at(2) == marker) ||
      (board.at(0).at(2) == marker &&
        board.at(1).at(1) == marker &&
        board.at(2).at(0) == marker)
    ) {
      return true;
    }
  };

  const fullBoardCheck = () => {
    if (
      board.at(0).every((i) => i != 0) &&
      board.at(1).every((i) => i != 0) &&
      board.at(2).every((i) => i != 0)
    ) {
      return true;
    }
  };

  const clearBoard = () =>
    (board = [
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0],
    ]);

  return {
    getBoard,
    validMoveCheck,
    placeMarker,
    winCondition,
    fullBoardCheck,
    clearBoard,
  };
})();

const playerProfiles = function (playerName, marker) {
  let score = 0;
  const increaseScore = () => score++;
  const getScore = () => score;

  return {
    playerName,
    marker,
    increaseScore,
    getScore,
  };
};

const gameControl = (function () {
  const playerOne = playerProfiles("Player One", 1);
  const playerTwo = playerProfiles("Player Two", 2);

  const players = [playerOne, playerTwo];
  let currentPlayer = players[0];

  const switchPlayers = () => {
    if (currentPlayer == players[0]) {
      currentPlayer = players[1];
    } else {
      currentPlayer = players[0];
    }
  };

  const takeTurn = (row, col) => {
    if (gameBoard.validMoveCheck(row, col)) {
      return;
    }

    gameBoard.placeMarker(row, col, currentPlayer.marker);
    console.log(gameBoard.getBoard());

    if (gameBoard.winCondition(currentPlayer.marker)) {
      currentPlayer.increaseScore();

      console.log(
        `${
          currentPlayer.playerName
        } wins! Current Score: Player One: ${playerOne.getScore()} Player Two: ${playerTwo.getScore()}`
      );
      gameBoard.clearBoard();
    } else if (gameBoard.fullBoardCheck()) {
      console.log(`Draw! score score bleh blah bloh`);
      gameBoard.clearBoard();
    } else {
      switchPlayers();
    }
  };
  return { takeTurn };
})();
