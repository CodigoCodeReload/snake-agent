const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('score');
const highScoreDisplay = document.getElementById('high-score');
const gameOverOverlay = document.getElementById('game-over-overlay');
const restartButton = document.getElementById('restart-button');
const finalScoreDisplay = document.getElementById('final-score');

const UP = { x: 0, y: -1 };
const DOWN = { x: 0, y: 1 };
const LEFT = { x: -1, y: 0 };
const RIGHT = { x: 1, y: 0 };

let snake = [
    { x: 10, y: 10 }
];
let food = { x: 0, y: 0 };
let dx = 0;
let dy = 0;
let changingDirection = false;
let score = 0;
let highScore = localStorage.getItem('snakeHighScore') || 0;
let gameInterval;

const GAME_SPEED = 150; // milliseconds
const GRID_SIZE = 20;

// Mobile button elements
const upBtn = document.getElementById('up-btn');
const downBtn = document.getElementById('down-btn');
const leftBtn = document.getElementById('left-btn');
const rightBtn = document.getElementById('right-btn');

function updateHighScore() {
    if (score > highScore) {
        highScore = score;
        localStorage.setItem('snakeHighScore', highScore);
        highScoreDisplay.textContent = highScore;
    }
}

function resetGame() {
    snake = [{ x: 10, y: 10 }];
    dx = 0;
    dy = 0;
    changingDirection = false;
    score = 0;
    scoreDisplay.textContent = score;
    gameOverOverlay.classList.add('hidden');
    document.addEventListener('keydown', handleKeyPress);
    upBtn.addEventListener('click', handleMobileClick);
    downBtn.addEventListener('click', handleMobileClick);
    leftBtn.addEventListener('click', handleMobileClick);
    rightBtn.addEventListener('click', handleMobileClick);
    randomizeFoodPosition();
    startGame();
}

function startGame() {
    if (gameInterval) clearInterval(gameInterval);
    gameInterval = setInterval(mainLoop, GAME_SPEED);
}

function mainLoop() {
    if (hasGameEnded()) {
        showGameOver();
        return;
    }

    changingDirection = false;
    const head = { x: snake[0].x + dx, y: snake[0].y + dy };
    snake.unshift(head);

    const didEatFood = snake[0].x === food.x && snake[0].y === food.y;
    if (didEatFood) {
        score += 10;
        scoreDisplay.textContent = score;
        updateHighScore();
        randomizeFoodPosition();
    } else {
        snake.pop();
    }
}

function drawSnakePart(snakePart) {
    ctx.fillStyle = 'lime';
    ctx.strokestyle = 'darkgreen';
    ctx.fillRect(snakePart.x * GRID_SIZE, snakePart.y * GRID_SIZE, GRID_SIZE, GRID_SIZE);
    ctx.strokeRect(snakePart.x * GRID_SIZE, snakePart.y * GRID_SIZE, GRID_SIZE, GRID_SIZE);
}

function drawFood() {
    ctx.fillStyle = 'red';
    ctx.strokestyle = 'darkred';
    ctx.fillRect(food.x * GRID_SIZE, food.y * GRID_SIZE, GRID_SIZE, GRID_SIZE);
    ctx.strokeRect(food.x * GRID_SIZE, food.y * GRID_SIZE, GRID_SIZE, GRID_SIZE);
}

function clearCanvas() {
    ctx.fillStyle = '#0d0d13'; // Background color matching CSS
    ctx.strokestyle = 'black';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeRect(0, 0, canvas.width, canvas.height);
}

function drawGame() {
    clearCanvas();
    drawSnakePart(snake[0]); // Draw head differently if needed
    for (let i = 1; i < snake.length; i++) {
        drawSnakePart(snake[i]);
    }
    drawFood();
}

function randomizeFoodPosition() {
    let newFoodPosition;
    do {
        newFoodPosition = {
            x: Math.floor(Math.random() * (canvas.width / GRID_SIZE)),
            y: Math.floor(Math.random() * (canvas.height / GRID_SIZE))
        };
    } while (isFoodOnSnake(newFoodPosition));
    food = newFoodPosition;
}

function isFoodOnSnake(position) {
    return snake.some(segment => segment.x === position.x && segment.y === position.y);
}

function hasGameEnded() {
    const hitLeftWall = snake[0].x < 0;
    const hitRightWall = snake[0].x >= canvas.width / GRID_SIZE;
    const hitTopWall = snake[0].y < 0;
    const hitBottomWall = snake[0].y >= canvas.height / GRID_SIZE;

    const hitSelf = snake.slice(1).some(segment => segment.x === snake[0].x && segment.y === snake[0].y);

    return hitLeftWall || hitRightWall || hitTopWall || hitBottomWall || hitSelf;
}

function showGameOver() {
    finalScoreDisplay.textContent = score;
    gameOverOverlay.classList.remove('hidden');
    document.removeEventListener('keydown', handleKeyPress);
    upBtn.removeEventListener('click', handleMobileClick);
    downBtn.removeEventListener('click', handleMobileClick);
    leftBtn.removeEventListener('click', handleMobileClick);
    rightBtn.removeEventListener('click', handleMobileClick);
    clearInterval(gameInterval);
}

function changeDirection(newDirection) {
    if (changingDirection) return;
    changingDirection = true;

    const currentDirection = { x: dx, y: dy };

    // Prevent 180 degree turns
    if ((newDirection.x === -currentDirection.x && newDirection.y === -currentDirection.y) || (newDirection.x === 0 && newDirection.y === 0)) {
        return;
    }

    dx = newDirection.x;
    dy = newDirection.y;
}

function handleKeyPress(event) {
    const keyPressed = event.key.toLowerCase();
    switch (keyPressed) {
        case 'arrowup':
        case 'w':
            changeDirection(UP);
            break;
        case 'arrowdown':
        case 's':
            changeDirection(DOWN);
            break;
        case 'arrowleft':
        case 'a':
            changeDirection(LEFT);
            break;
        case 'arrowright':
        case 'd':
            changeDirection(RIGHT);
            break;
    }
}

function handleMobileClick(event) {
    const buttonId = event.target.id;
    switch (buttonId) {
        case 'up-btn':
            changeDirection(UP);
            break;
        case 'down-btn':
            changeDirection(DOWN);
            break;
        case 'left-btn':
            changeDirection(LEFT);
            break;
        case 'right-btn':
            changeDirection(RIGHT);
            break;
    }
}

// Initial setup
highScoreDisplay.textContent = highScore;
randomizeFoodPosition();

restartButton.addEventListener('click', resetGame);

// Initial game start after setup
resetGame();

// Game loop drawing
setInterval(drawGame, 100);
