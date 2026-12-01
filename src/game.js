const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const scoreDisplay = document.getElementById('score');
const highScoreDisplay = document.getElementById('highScore');
const gameOverOverlay = document.getElementById('gameOverOverlay');

const upButton = document.getElementById('up');
const downButton = document.getElementById('down');
const leftButton = document.getElementById('left');
const rightButton = document.getElementById('right');
const restartButton = document.getElementById('restartButton');

const gridSize = 20;
const canvasSize = 400;
cvas.width = canvasSize;
canvas.height = canvasSize;

let snake;
let food;
let dx, dy;
let score;
let highScore;
let changingDirection;
let gameLoopId;
let isGameOver;

const INITIAL_SPEED = 150;
let gameSpeed = INITIAL_SPEED;

// --- Lógica Pura (Exportable) ---
function generateFood(currentSnake) {
    let newFood;
    while (true) {
        const foodX = Math.floor(Math.random() * (canvasSize / gridSize)) * gridSize;
        const foodY = Math.floor(Math.random() * (canvasSize / gridSize)) * gridSize;
        if (!currentSnake.some(segment => segment.x === foodX && segment.y === foodY)) {
            newFood = { x: foodX, y: foodY };
            break;
        }
    }
    return newFood;
}

function moveSnake(currentSnake, currentDx, currentDy, currentFood, currentGridSize, currentCanvasSize) {
    const head = { x: currentSnake[0].x + currentDx, y: currentSnake[0].y + currentDy };

    // Prevención de colisión por giro rápido (180 grados)
    if ((currentDx === currentGridSize && currentDy === 0 && currentSnake.length > 1 && head.x === currentSnake[1].x) ||
        (currentDx === -currentGridSize && currentDy === 0 && currentSnake.length > 1 && head.x === currentSnake[1].x) ||
        (currentDy === currentGridSize && currentDx === 0 && currentSnake.length > 1 && head.y === currentSnake[1].y) ||
        (currentDy === -currentGridSize && currentDx === 0 && currentSnake.length > 1 && head.y === currentSnake[1].y)) {
        return { snake: currentSnake, ateFood: false, collision: false };
    }

    const newSnake = [head, ...currentSnake];

    const ateFood = head.x === currentFood.x && head.y === currentFood.y;
    if (ateFood) {
        // La serpiente crece, no se elimina la cola
    } else {
        newSnake.pop();
    }

    const collision = checkCollision(newSnake, currentGridSize, currentCanvasSize);

    return { snake: newSnake, ateFood: ateFood, collision: collision };
}

function checkCollision(currentSnake, currentGridSize, currentCanvasSize) {
    const head = currentSnake[0];
    const canvasCollision = head.x < 0 || head.x >= currentCanvasSize || head.y < 0 || head.y >= currentCanvasSize;
    const selfCollision = currentSnake.slice(1).some(segment => segment.x === head.x && segment.y === head.y);
    return canvasCollision || selfCollision;
}

function updateGameLogic(state) {
    let { snake, dx, dy, food, score, highScore, isGameOver, gameSpeed, changingDirection } = state;

    if (isGameOver) return state;

    // Simular el movimiento de la serpiente
    const moveResult = moveSnake(snake, dx, dy, food, gridSize, canvasSize);
    snake = moveResult.snake;
    const ateFood = moveResult.ateFood;
    const collision = moveResult.collision;

    if (collision) {
        isGameOver = true;
        if (score > highScore) {
            highScore = score;
            localStorage.setItem('snakeHighScore', highScore);
        }
        return { ...state, snake, isGameOver, highScore, collision };
    }

    if (ateFood) {
        score += 10;
        food = generateFood(snake);
        if (gameSpeed > 50) {
            gameSpeed -= 5;
        }
    }

    // Resetear changingDirection después de que la serpiente se ha movido
    changingDirection = false;

    return { ...state, snake, food, score, highScore, gameSpeed, changingDirection };
}

// --- Estado Inicial y Funciones de Renderizado ---
function setInitialState() {
    snake = [
        { x: 10 * gridSize, y: 10 * gridSize },
        { x: 9 * gridSize, y: 10 * gridSize },
        { x: 8 * gridSize, y: 10 * gridSize }
    ];
    food = generateFood(snake);
    dx = gridSize;
    dy = 0;
    score = 0;
    changingDirection = false;
    isGameOver = false;
    gameSpeed = INITIAL_SPEED;
    gameOverOverlay.classList.add('hidden');
    scoreDisplay.textContent = score;
    highScoreDisplay.textContent = highScore;
}

function drawSnakePart(snakePart) {
    ctx.fillStyle = 'lightgreen';
    ctx.strokestyle = 'darkgreen';
    ctx.fillRect(snakePart.x, snakePart.y, gridSize, gridSize);
    ctx.strokeRect(snakePart.x, snakePart.y, gridSize, gridSize);
}

function drawSnake() {
    snake.forEach(drawSnakePart);
}

function drawFood() {
    ctx.fillStyle = 'red';
    ctx.strokestyle = 'darkred';
    ctx.fillRect(food.x, food.y, gridSize, gridSize);
    ctx.strokeRect(food.x, food.y, gridSize, gridSize);
}

function clearCanvas() {
    ctx.fillStyle = '#0d0d13'; // Fondo del canvas
    ctx.strokestyle = 'black';
    ctx.fillRect(0, 0, canvasSize, canvasSize);
    ctx.strokeRect(0, 0, canvasSize, canvasSize);
}

function updateDOM() {
    scoreDisplay.textContent = score;
    highScoreDisplay.textContent = highScore;
    if (isGameOver) {
        gameOverOverlay.classList.remove('hidden');
    } else {
        gameOverOverlay.classList.add('hidden');
    }
}

// --- Bucle Principal y Controladores ---
function main() {
    if (isGameOver) return;

    const currentState = {
        snake, dx, dy, food, score, highScore, isGameOver, gameSpeed, changingDirection
    };

    const nextState = updateGameLogic(currentState);

    snake = nextState.snake;
    dx = nextState.dx;
    dy = nextState.dy;
    food = nextState.food;
    score = nextState.score;
    highScore = nextState.highScore;
    isGameOver = nextState.isGameOver;
    gameSpeed = nextState.gameSpeed;
    changingDirection = nextState.changingDirection;

    clearCanvas();
    drawFood();
    drawSnake();
    updateDOM();

    if (!isGameOver) {
        gameLoopId = setTimeout(main, gameSpeed);
    }
}

function changeDirection(event) {
    const keyPressed = event.key.toLowerCase();

    const goingUp = dy === -gridSize;
    const goingDown = dy === gridSize;
    const goingLeft = dx === -gridSize;
    const goingRight = dx === gridSize;

    if (changingDirection) return;

    if (keyPressed === 'arrowup' && !goingDown) { dx = 0; dy = -gridSize; changingDirection = true; }
    else if (keyPressed === 'arrowdown' && !goingUp) { dx = 0; dy = gridSize; changingDirection = true; }
    else if (keyPressed === 'arrowleft' && !goingRight) { dx = -gridSize; dy = 0; changingDirection = true; }
    else if (keyPressed === 'arrowright' && !goingLeft) { dx = gridSize; dy = 0; changingDirection = true; }
    else if (keyPressed === 'w' && !goingDown) { dx = 0; dy = -gridSize; changingDirection = true; }
    else if (keyPressed === 's' && !goingUp) { dx = 0; dy = gridSize; changingDirection = true; }
    else if (keyPressed === 'a' && !goingRight) { dx = -gridSize; dy = 0; changingDirection = true; }
    else if (keyPressed === 'd' && !goingLeft) { dx = gridSize; dy = 0; changingDirection = true; }
}

function handleMobileControl(direction) {
    if (changingDirection) return;

    const goingUp = dy === -gridSize;
    const goingDown = dy === gridSize;
    const goingLeft = dx === -gridSize;
    const goingRight = dx === gridSize;

    switch (direction) {
        case 'up':
            if (!goingDown) { dx = 0; dy = -gridSize; changingDirection = true; }
            break;
        case 'down':
            if (!goingUp) { dx = 0; dy = gridSize; changingDirection = true; }
            break;
        case 'left':
            if (!goingRight) { dx = -gridSize; dy = 0; changingDirection = true; }
            break;
        case 'right':
            if (!goingLeft) { dx = gridSize; dy = 0; changingDirection = true; }
            break;
    }
}

function resetGame() {
    if (gameLoopId) clearInterval(gameLoopId);
    setInitialState();
    main();
}

// Event Listeners
window.addEventListener('keydown', changeDirection);

upButton.addEventListener('click', () => handleMobileControl('up'));
downButton.addEventListener('click', () => handleMobileControl('down'));
leftButton.addEventListener('click', () => handleMobileControl('left'));
rightButton.addEventListener('click', () => handleMobileControl('right'));
restartButton.addEventListener('click', resetGame);

// Cargar high score desde localStorage
highScore = localStorage.getItem('snakeHighScore') || 0;

// Inicializar el juego
setInitialState();
main();

// Exportar funciones para pruebas
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        generateFood,
        moveSnake,
        checkCollision,
        updateGameLogic,
        setInitialState,
        drawSnakePart,
        drawSnake,
        drawFood,
        clearCanvas,
        updateDOM,
        changeDirection,
        handleMobileControl,
        resetGame
    };
}
