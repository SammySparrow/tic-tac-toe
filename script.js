// --- BOARD CONTROL --- //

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
    } else {
      return false;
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
    if (board.every((row) => row.every((index) => index !== 0))) {
      return true;
    }
  };

  const clearBoard = () => {
    board = [
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0],
    ];
  };

  return {
    getBoard,
    validMoveCheck,
    placeMarker,
    winCondition,
    fullBoardCheck,
    clearBoard,
  };
})();

// PLAYER CREATION //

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

// PLAYER MANAGER //

const playerManager = (function () {
  const playerOne = playerProfiles("Player One", "X");
  const playerTwo = playerProfiles("Player Two", "O");

  const rename = () => {
    let nameOne = prompt("Enter a name for Player One", "Player One");
    let nameTwo = prompt("Enter a name for Player Two", "Player Two");

    playerOne.playerName = nameOne;
    playerTwo.playerName = nameTwo;
  };

  return { playerOne, playerTwo, rename };
})();

// GAME CONTROL //

const gameControl = (function () {
  const players = [playerManager.playerOne, playerManager.playerTwo];
  let currentPlayer = players[0];

  const switchPlayers = () => {
    currentPlayer == players[0]
      ? (currentPlayer = players[1])
      : (currentPlayer = players[0]);
  };

  const takeTurn = (row, col, square) => {
    if (
      gameBoard.validMoveCheck(row, col) ||
      gameBoard.winCondition(currentPlayer.marker)
    ) {
      return;
    }

    gameBoard.placeMarker(row, col, currentPlayer.marker);
    docControl.uiMarker(square, currentPlayer, players);

    if (gameBoard.winCondition(currentPlayer.marker)) {
      currentPlayer.increaseScore();

      docControl.display(
        `${currentPlayer.playerName} wins!`,
        players[0],
        players[1]
      );
      return;
    } else if (gameBoard.fullBoardCheck()) {
      docControl.display("Draw", players[0], players[1]);
      return;
    } else {
      switchPlayers();
    }
  };
  return { takeTurn };
})();

// --- DOM CONTROL --- //

const docControl = (function () {
  const docBoard = document.querySelector(".game-wrapper").childNodes;

  const clearUI = () => {
    gameBoard.clearBoard();
    for (let i of docBoard) {
      i.textContent = null;
    }
  };

  const uiMarker = (square, player, players) => {
    player == players[0]
      ? (square.style.color = "#DB324D")
      : (square.style.color = "#3DA5D9");
    square.textContent = player.marker;
  };

  const display = (message, playerOne, playerTwo) => {
    const displayMessage = document.querySelector(".display");
    const displayScoreOne = document.querySelector(".score-one");
    const displayScoreTwo = document.querySelector(".score-two");

    displayMessage.textContent = message;
    displayScoreOne.textContent = `${
      playerOne.playerName
    }: ${playerOne.getScore()}`;
    displayScoreTwo.textContent = `${
      playerTwo.playerName
    }: ${playerTwo.getScore()}`;
  };

  return { clearUI, uiMarker, display };
})();

const uiBoard = document.querySelector(".game-wrapper");
uiBoard.addEventListener("click", (e) => {
  gameControl.takeTurn(
    e.target.getAttribute("row"),
    e.target.getAttribute("col"),
    e.target
  );
});

const controls = document.querySelector(".buttons");
controls.addEventListener("click", (e) => {
  let tar = e.target.getAttribute("id");

  if (tar == "new-round") {
    docControl.clearUI();
    gameBoard.clearBoard();
  } else if (tar == "change-names") {
    playerManager.rename();
  }
});

// Clean up time
// Make module for handling player profiles
// Clean up winConditions
// Organise into logical flow
// Refactor modules so they only handle one responsibility (Players, profiles, game logic & DOM)
