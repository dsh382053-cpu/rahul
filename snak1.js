const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreText = document.getElementById("score");
const message = document.getElementById("message");
const startBtn = document.getElementById("startBtn");

const box = 20;
let snake, food, direction, score, game;
let nextDirection = "RIGHT";

function startGame() {
    snake = [
        { x: 200, y: 200 },
        { x: 180, y: 200 },
        { x: 160, y: 200 }
    ];

    food = createFood();
    direction = "RIGHT";
    nextDirection = "RIGHT";
    score = 0;

    scoreText.textContent = score;
    message.textContent = "Use Arrow Keys to Move";
    startBtn.textContent = "Restart Game";

    clearInterval(game);
    game = setInterval(drawGame, 300);
}

function createFood() {
    return {
        x: Math.floor(Math.random() * 20) * box,
        y: Math.floor(Math.random() * 20) * box
    };
}

document.addEventListener("keydown", function(event) {
    if (event.key === "ArrowUp" && direction !== "DOWN")
        nextDirection = "UP";

    if (event.key === "ArrowDown" && direction !== "UP")
        nextDirection = "DOWN";

    if (event.key === "ArrowLeft" && direction !== "RIGHT")
        nextDirection = "LEFT";

    if (event.key === "ArrowRight" && direction !== "LEFT")
        nextDirection = "RIGHT";
});

function drawGame() {
    direction = nextDirection;

    ctx.fillStyle = "#111";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Food
    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, box, box);

    // Snake
    snake.forEach((part, index) => {
        ctx.fillStyle = index === 0 ? "#00ff88" : "#00cc66";
        ctx.fillRect(part.x, part.y, box - 2, box - 2);
    });

    let head = { ...snake[0] };

    if (direction === "UP") head.y -= box;
    if (direction === "DOWN") head.y += box;
    if (direction === "LEFT") head.x -= box;
    if (direction === "RIGHT") head.x += box;

    // Game Over
    if (
        head.x < 0 ||
        head.x >= canvas.width ||
        head.y < 0 ||
        head.y >= canvas.height ||
        snake.some(part => part.x === head.x && part.y === head.y)
    ) {
        clearInterval(game);
        message.textContent = "Game Over! 😢";
        return;
    }

    snake.unshift(head);

    // Food eaten
    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreText.textContent = score;
        food = createFood();
    } else {
        snake.pop();
    }
}

startBtn.addEventListener("click", startGame);
