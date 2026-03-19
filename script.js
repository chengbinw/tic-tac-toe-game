// Game state
let currentPlayer = 'X';
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;
let scores = { X: 0, O: 0, draw: 0 };
let winningCells = [];

// DOM elements
const gameBoardElement = document.getElementById('game-board');
const playerTurnElement = document.getElementById('player-turn');
const messageElement = document.getElementById('message');
const resetBtn = document.getElementById('reset-btn');
const newGameBtn = document.getElementById('new-game-btn');
const themeToggleBtn = document.getElementById('theme-toggle');
const scoreXElement = document.getElementById('score-x').querySelector('.score-value');
const scoreOElement = document.getElementById('score-o').querySelector('.score-value');
const scoreDrawElement = document.getElementById('score-draw').querySelector('.score-value');

// Winning combinations
const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6]             // diagonals
];

// Initialize the game
function initGame() {
    createBoard();
    updatePlayerTurn();
    updateScores();
    resetMessage();

    // Load saved theme
    const savedTheme = localStorage.getItem('ticTacToeTheme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeButton(savedTheme);

    // Event listeners
    resetBtn.addEventListener('click', resetGame);
    newGameBtn.addEventListener('click', newGame);
    themeToggleBtn.addEventListener('click', toggleTheme);
}

// Create the game board cells
function createBoard() {
    gameBoardElement.innerHTML = '';

    for (let i = 0; i < 9; i++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');
        cell.dataset.index = i;

        cell.addEventListener('click', () => handleCellClick(i));

        gameBoardElement.appendChild(cell);
    }
}

// Handle cell click
function handleCellClick(index) {
    // Check if cell is empty and game is active
    if (gameBoard[index] !== '' || !gameActive) {
        return;
    }

    // Update game board
    gameBoard[index] = currentPlayer;

    // Update UI
    const cellElement = document.querySelector(`.cell[data-index="${index}"]`);
    cellElement.textContent = currentPlayer;
    cellElement.classList.add(currentPlayer.toLowerCase());

    // Check for win or draw
    if (checkWin()) {
        endGame(`${currentPlayer} Wins!`);
        scores[currentPlayer]++;
        highlightWinningCells();
    } else if (checkDraw()) {
        endGame("It's a Draw!");
        scores.draw++;
    } else {
        // Switch player
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        updatePlayerTurn();
    }

    updateScores();
}

// Check for win
function checkWin() {
    for (const pattern of winPatterns) {
        const [a, b, c] = pattern;
        if (gameBoard[a] && gameBoard[a] === gameBoard[b] && gameBoard[a] === gameBoard[c]) {
            winningCells = pattern;
            return true;
        }
    }
    return false;
}

// Check for draw
function checkDraw() {
    return gameBoard.every(cell => cell !== '');
}

// End the game
function endGame(message) {
    gameActive = false;
    showMessage(message);

    // Update player turn display
    playerTurnElement.innerHTML = '<span class="player-text">Game Over</span>';
}

// Highlight winning cells
function highlightWinningCells() {
    winningCells.forEach(index => {
        const cellElement = document.querySelector(`.cell[data-index="${index}"]`);
        cellElement.classList.add('winning');
    });
}

// Update player turn display
function updatePlayerTurn() {
    const playerIcon = playerTurnElement.querySelector('.player-icon');
    const playerText = playerTurnElement.querySelector('.player-text');

    playerIcon.textContent = currentPlayer;
    playerText.textContent = `Player ${currentPlayer}'s Turn`;

    // Update icon color
    playerIcon.style.color = currentPlayer === 'X'
        ? getComputedStyle(document.documentElement).getPropertyValue('--primary-color')
        : getComputedStyle(document.documentElement).getPropertyValue('--secondary-color');
}

// Update score display
function updateScores() {
    scoreXElement.textContent = scores.X;
    scoreOElement.textContent = scores.O;
    scoreDrawElement.textContent = scores.draw;
}

// Show message
function showMessage(text) {
    messageElement.textContent = text;
    messageElement.className = 'message';

    if (text.includes('Wins')) {
        messageElement.classList.add('win');
    } else if (text.includes('Draw')) {
        messageElement.classList.add('draw');
    }
}

// Reset message
function resetMessage() {
    messageElement.textContent = '';
    messageElement.className = 'message';
}

// Reset game (keep scores)
function resetGame() {
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = 'X';
    gameActive = true;
    winningCells = [];

    // Clear board UI
    const cells = document.querySelectorAll('.cell');
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('x', 'o', 'winning');
    });

    updatePlayerTurn();
    resetMessage();
}

// New game (reset scores too)
function newGame() {
    scores = { X: 0, O: 0, draw: 0 };
    resetGame();
    updateScores();
}

// Toggle theme
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('ticTacToeTheme', newTheme);

    updateThemeButton(newTheme);
}

// Update theme button icon
function updateThemeButton(theme) {
    const icon = themeToggleBtn.querySelector('i');
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// Initialize the game when DOM is loaded
document.addEventListener('DOMContentLoaded', initGame);

// Add some fun effects
document.addEventListener('DOMContentLoaded', () => {
    // Add initial animation to title
    const title = document.querySelector('header h1');
    title.style.opacity = '0';
    title.style.transform = 'translateY(-20px)';

    setTimeout(() => {
        title.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        title.style.opacity = '1';
        title.style.transform = 'translateY(0)';
    }, 300);

    // Add hover effect to score cards
    const scoreCards = document.querySelectorAll('.score');
    scoreCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
});