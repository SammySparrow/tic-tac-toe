// TO DO:

// Win conditions...
// board[0],[1], and [2] .every = current player marker then row win condition met.
// if player marker index of the same amongst all 3 rows, column win condition met.
// if player marker increments by one amongst all 3 rows or decrements by one, win condition met?
// that or just hard code diagonals

// Board full check.
// if 0 not in any array, then board is full.

// UI control...
// Prompt for turn, or just allow clicking the squares and add an id to each square
// Translate markers 1 & 2 to "x" & "o"

// Rough logic:
// Board starts full of 0's
// placeMarker used to add player marker
// Row and column arguments decided by either prompts or click events for each div/square
// Win condition is checked 1st
// Full board check 2nd
// Else...
// Switches current player and allows for next move
// Scores increment handled by player profiles
// When win condition or full board checks are met, use clear board function, increment scores

// Game control...
// What initiates the round?
// What arguments are passed?
// Where are the arguments generated?
// Where do the arguments go?
// What controls each turn vs each round? Different functions?
// Arguments get passed to placeMarker, so:
//

const gameBoard = (function () {
  let board = [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ];

  const getBoard = () => board;

  const placeMarker = (row, col, marker) =>
    board.at(row).splice(col, 1, marker);

  const clearBoard = () =>
    (board = [
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0],
    ]);

  return { getBoard, placeMarker, clearBoard };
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

const gameControl = (function (row, col) {
  const playerOne = playerProfiles("Player One", 1);
  const playerTwo = playerProfiles("Player Two", 2);

  const players = [playerOne, playerTwo];
  let currentPlayer = players[0];

  function switchPlayers() {
    if (currentPlayer == players[0]) {
      currentPlayer = players[1];
    } else {
      currentPlayer = players[0];
    }
  }

  // Prompt input goes here, values used for arguments in startRound //

  // win conditions in gameBoard?
  // gameControl > prompt controls > startRound, call switchPlayers in startRound?

  function startRound(row, col) {
    console.log(gameBoard.getBoard());
    gameBoard.placeMarker(row, col, currentPlayer.marker);
    console.log(gameBoard.getBoard());

    // TEMP
    let winCondition = false;
    let boardFullCheck = false;
    // TEMP
    if (winCondition) {
      currentPlayer.increaseScore();

      console.log(
        `${
          currentPlayer.playerName
        } wins! Current Score: Player One: ${playerOne.getScore()} Player Two: ${playerTwo.getScore()}`
      );
      gameBoard.clearBoard();
    } else if (boardFullCheck) {
      console.log(`Draw! score score bleh blah bloh`);
    } else {
      switchPlayers();
    }
  }
  return { startRound };
})();

gameControl.startRound(1, 2);
gameControl.startRound(0, 2);
gameControl.startRound(1, 1);
gameControl.startRound(1, 0);

// gameControl:
// Create playerOne and playerTwo variables using playerProfile
// Create currentPlayer to access the current players name and marker
// Get current player
// Take prompt input(sort this out later)
// startRound:
// Print the board to console
// Use placeMarker using player marker as argument
// Print current board to console
// *imaginary win condition check that I still need to figure out*
// IF win condition met:
// Print current player wins to log
// currentPlayer[?].increaseScore
// Print currentPlayer 1 & 2 score to console
// gameBoard.clearBoard
// Loop back to start
// ELSE IF board contains no 0's:
// Print "Draw" to console
// Print currentPlayer 1 & 2 to console
// gameBoard.clearBoard
// Loop back to start
// ELSE:
// Switch currentPlayer
// Loop back to start
