let board = [];
let moves = 0;

const boardElement = document.getElementById("board");
const movesElement = document.getElementById("moves");
const messageElement = document.getElementById("message");
const restartButton = document.getElementById("restart");

async function loadBoard() {
  const response = await fetch("data/board.json");
  const data = await response.json();

  board = data.board.map(row => [...row]);
  moves = 0;

  movesElement.textContent = moves;
  messageElement.textContent = "";

  renderBoard();
}

function renderBoard() {
  boardElement.innerHTML = "";

  board.forEach((row, i) => {
    row.forEach((cell, j) => {
      const button = document.createElement("button");
      button.classList.add("cell");

      if (cell === 1) {
        button.classList.add("on");
      }

      button.addEventListener("click", () => makeMove(i, j));
      boardElement.appendChild(button);
    });
  });
}

function makeMove(row, col) {
  toggleCell(row, col);
  toggleCell(row - 1, col);
  toggleCell(row + 1, col);
  toggleCell(row, col - 1);
  toggleCell(row, col + 1);

  moves++;
  movesElement.textContent = moves;

  renderBoard();
  checkWin();
}

function toggleCell(row, col) {
  if (row >= 0 && row < 5 && col >= 0 && col < 5) {
    board[row][col] = board[row][col] === 1 ? 0 : 1;
  }
}

function checkWin() {
  const isWin = board.every(row => row.every(cell => cell === 0));

  if (isWin) {
    messageElement.textContent = `Вітаємо! Ви перемогли за ${moves} ходів 🎉`;
  }
}

restartButton.addEventListener("click", loadBoard);

loadBoard();