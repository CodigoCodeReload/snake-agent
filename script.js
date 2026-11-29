const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const scoreElement = document.getElementById('score');
const highScoreElement = document.getElementById('high-score');
const finalScoreElement = document.getElementById('final-score');
const gameOverScreen = document.getElementById('game-over-screen');
const restartBtn = document.getElementById('restart-btn');

// Configuración de la cuadrícula
const gridSize = 20; // Tamaño de cada celda en px
const tileCount = canvas.width / gridSize; // 400 / 20 = 20 celdas por lado

// Estado del juego
let snake = [];
let food = { x: 0, y: 0 };
let dx = gridSize; // Velocidad X inicial (movimiento a la derecha)
let dy = 0;        // Velocidad Y inicial
let score = 0;
let highScore = localStorage.getItem('snakeHighScore') || 0;
let gameInterval = null;
let changingDirection = false; // Evita giros de 180° inmediatos por múltiples pulsaciones

highScoreElement.textContent = highScore;

// Event Listeners para Teclado
document.addEventListener('keydown', changeDirection);
restartBtn.addEventListener('click', startGame);

// Event Listeners para Controles Táctiles/Móviles
document.getElementById('btn-up').addEventListener('click', () => setDirection('up'));
document.getElementById('btn-down').addEventListener('click', () => setDirection('down'));
document.getElementById('btn-left').addEventListener('click', () => setDirection('left'));
document.getElementById('btn-right').addEventListener('click', () => setDirection('right'));

// Iniciar el juego automáticamente al cargar
startGame();

function startGame() {
    // Restablecer variables
    snake = [
        { x: 160, y: 200 },
        { x: 140, y: 200 },
        { x: 120, y: 200 }
    ];
    score = 0;
    dx = gridSize;
    dy = 0;
    scoreElement.textContent = score;
    gameOverScreen.classList.add('hidden');
    
    generateFood();

    if (gameInterval) clearInterval(gameInterval);
    // Ejecutar el bucle principal cada 100ms (10 FPS)
    gameInterval = setInterval(gameLoop, 100);
}

function gameLoop() {
    if (isGameOver()) {
        handleGameOver();
        return;
    }

    changingDirection = false;
    clearCanvas();
    drawFood();
    moveSnake();
    drawSnake();
}

function clearCanvas() {
    ctx.fillStyle = '#0d0d13';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawSnake() {
    snake.forEach((part, index) => {
        // La cabeza tiene un color ligeramente más brillante
        ctx.fillStyle = index === 0 ? '#66BB6A' : '#4CAF50';
        ctx.strokeStyle = '#0d0d13';
        
        ctx.fillRect(part.x, part.y, gridSize, gridSize);
        ctx.strokeRect(part.x, part.y, gridSize, gridSize);
    });
}

function moveSnake() {
    // Crear la nueva cabeza basada en la dirección actual
    const head = { x: snake[0].x + dx, y: snake[0].y + dy };
    snake.unshift(head);

    // Verificar si comió la comida
    const ateFood = snake[0].x === food.x && snake[0].y === food.y;
    if (ateFood) {
        score += 10;
        scoreElement.textContent = score;
        generateFood();
    } else {
        // Si no comió, elimina la cola para mantener el tamaño constante
        snake.pop();
    }
}

function generateFood() {
    let validPosition = false;
    
    while (!validPosition) {
        food.x = Math.floor(Math.random() * tileCount) * gridSize;
        food.y = Math.floor(Math.random() * tileCount) * gridSize;

        // Verificar que la comida no caiga dentro del cuerpo de la serpiente
        validPosition = !snake.some(part => part.x === food.x && part.y === food.y);
    }
}

function drawFood() {
    ctx.fillStyle = '#FF5252';
    ctx.beginPath();
    // Dibujar la comida como un círculo para diferenciarla de la serpiente
    const radius = gridSize / 2;
    ctx.arc(food.x + radius, food.y + radius, radius - 2, 0, Math.PI * 2);
    ctx.fill();
}

function changeDirection(event) {
    const key = event.key.toLowerCase();
    const keyCode = event.keyCode;

    // Evitar que las teclas de flechas desplacen la página hacia arriba o abajo
    if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(key)) {
        event.preventDefault();
    }

    if (key === 'arrowleft' || key === 'a') setDirection('left');
    if (key === 'arrowup' || key === 'w') setDirection('up');
    if (key === 'arrowright' || key === 'd') setDirection('right');
    if (key === 'arrowdown' || key === 's') setDirection('down');
}

function setDirection(dir) {
    if (changingDirection) return;

    const goingUp = dy === -gridSize;
    const goingDown = dy === gridSize;
    const goingRight = dx === gridSize;
    const goingLeft = dx === -gridSize;

    if (dir === 'left' && !goingRight) {
        dx = -gridSize;
        dy = 0;
        changingDirection = true;
    }
    if (dir === 'up' && !goingDown) {
        dx = 0;
        dy = -gridSize;
        changingDirection = true;
    }
    if (dir === 'right' && !goingLeft) {
        dx = gridSize;
        dy = 0;
        changingDirection = true;
    }
    if (dir === 'down' && !goingUp) {
        dx = 0;
        dy = gridSize;
        changingDirection = true;
    }
}

function isGameOver() {
    const head = snake[0];

    // Colisión con paredes
    const hitLeftWall = head.x < 0;
    const hitRightWall = head.x >= canvas.width;
    const hitTopWall = head.y < 0;
    const hitBottomWall = head.y >= canvas.height;

    if (hitLeftWall || hitRightWall || hitTopWall || hitBottomWall) {
        return true;
    }

    // Colisión con el propio cuerpo (empezando desde la posición 1 en adelante)
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            return true;
        }
    }

    return false;
}

function handleGameOver() {
    clearInterval(gameInterval);

    // Actualizar High Score si corresponde
    if (score > highScore) {
        highScore = score;
        localStorage.setItem('snakeHighScore', highScore);
        highScoreElement.textContent = highScore;
    }

    finalScoreElement.textContent = score;
    gameOverScreen.classList.remove('hidden');
}
