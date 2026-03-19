# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a browser-based Tic Tac Toe game built with vanilla HTML, CSS, and JavaScript. It features a responsive design, light/dark theme switching, score tracking, and smooth animations.

## Development Setup

No build tools, package managers, or external dependencies are required. The game runs directly in any modern browser.

**To run the game locally:**
- Open `index.html` in a web browser
- For local development with hot reload, you can use a simple HTTP server:
  ```bash
  python -m http.server 8000
  # or
  npx serve
  ```

There are no linting, testing, or build commands.

## Architecture

The project consists of three core files:

### `index.html`
- Contains the game's HTML structure
- Semantic markup with appropriate ARIA labels (consider adding if missing)
- Links to external Font Awesome icons for UI elements
- Divided into: header, game info (player turn + scoreboard), game board grid, control buttons, message area, footer

### `style.css`
- Uses CSS custom properties (CSS variables) for theming, defined in `:root` and `[data-theme="dark"]`
- Variables control colors, backgrounds, borders, and shadows
- Responsive design with media queries for mobile and tablet screens
- Animations (`pulse`, `celebrate`) and transitions for interactive feedback
- Grid layout for the 3×3 game board

### `script.js`
- Game state managed with global variables: `currentPlayer`, `gameBoard` (array), `gameActive`, `scores`, `winningCells`
- Win patterns defined as `winPatterns` (8 possible winning combinations)
- DOM elements cached at the top for performance
- Core functions:
  - `initGame()`: Initializes board, loads saved theme, attaches event listeners
  - `createBoard()`: Dynamically creates 9 cell elements with click handlers
  - `handleCellClick(index)`: Processes player moves, checks win/draw, updates UI
  - `checkWin()` / `checkDraw()`: Game logic
  - `endGame()`, `highlightWinningCells()`, `updatePlayerTurn()`, `updateScores()`
  - `resetGame()`: Clears board but preserves scores
  - `newGame()`: Resets scores and board
  - `toggleTheme()`: Switches between light/dark modes, persists choice in `localStorage`

## Key Implementation Details

- **Theme System**: The `data-theme` attribute on the root `<html>` element toggles between light and dark modes. CSS variables are redefined in `[data-theme="dark"]`. The user's preference is saved to `localStorage` under key `ticTacToeTheme`.
- **Game Board Representation**: A flat array of 9 strings (`''`, `'X'`, `'O'`) maps to the 3×3 grid. Cell indices: 0-2 top row, 3-5 middle, 6-8 bottom.
- **Winning Logic**: Iterates over `winPatterns` to find three matching non‑empty values.
- **UI Updates**: Direct DOM manipulation (no framework). Cells are selected via `dataset.index`.
- **Event Delegation**: Each cell has its own click listener; consider event delegation for performance if board grows.
- **Visual Feedback**: Winning cells pulse with a green background; messages animate; buttons have hover effects.

## Common Tasks & Pitfalls

- Adding new features: Modify `script.js` for logic, `style.css` for presentation, `index.html` for structure.
- Changing theme colors: Update the CSS custom properties in both `:root` and `[data-theme="dark"]`.
- Debugging: Use browser DevTools; there are no console logs by default.
- Extending the game (e.g., larger grid): Update `winPatterns`, `createBoard` loop, and CSS grid.

## Notes

- The game is purely front‑end; no server‑side component.
- No JavaScript frameworks or libraries are used (except Font Awesome CDN).
- Accessibility could be improved with ARIA attributes and keyboard navigation.
- The code is structured for readability over minimalism; refactor with care.