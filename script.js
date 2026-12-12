const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreElement = document.getElementById("score");
const restartBtn = document.getElementById("restartBtn");
const box = 20;
const totalColumns = canvas.width / box;
const totalRows = canvas.height / box;

let snake;
let food;
let direction;
let score;
let gameOver;
let gameInterval;

// START / RESTART GAME
function startGame() {
    clearInterval(gameInterval);

    snake = [
        { x: 10 * box, y: 10 * box },
        { x: 9 * box, y: 10 * box },
        { x: 8 * box, y: 10 * box }
    ];

    // Initial direction
    direction = "RIGHT";

    // Initial score
    score = 0;
    scoreElement.textContent = score;
    
    gameOver = false;
    generateFood();
    gameInterval = setInterval(gameLoop, 100);
}

function generateFood() {

    food = {
        x: Math.floor(Math.random() * totalColumns) * box,
        y: Math.floor(Math.random() * totalRows) * box
    };

    // Food should not appear on the snake
    for (let part of snake) {

        if (part.x === food.x && part.y === food.y) {
            generateFood();
            return;
        }
    }
}
// DRAW SNAKE AND FOOD
function drawGame() {

    // Clear canvas
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw snake
    for (let i = 0; i < snake.length; i++) {
        ctx.fillStyle = "#39ff00";
        ctx.fillRect(
            snake[i].x,
            snake[i].y,
            box,
            box
        );
        // Green segment borders
        ctx.strokeStyle = "#168b00";
        ctx.strokeRect(
            snake[i].x,
            snake[i].y,
            box,
            box
        );
    }

    // Draw red food
    ctx.fillStyle = "red";
    ctx.fillRect(
        food.x,
        food.y,
        box,
        box
    );
}


//CONTROL SNAKE DIRECTION
document.addEventListener("keydown", function(event) {

    const key = event.key.toLowerCase();

    // Prevent page scrolling with arrow keys
    if (["arrowup", "arrowdown", "arrowleft", "arrowright"].includes(key)) {
        event.preventDefault();
    }
    if ((key === "arrowup" || key === "w") && direction !== "DOWN") {
        direction = "UP";
    }
    else if ((key === "arrowdown" || key === "s") && direction !== "UP") {
        direction = "DOWN";
    }
    else if ((key === "arrowleft" || key === "a") && direction !== "RIGHT") {
        direction = "LEFT";
    }
    else if ((key === "arrowright" || key === "d") && direction !== "LEFT") {
        direction = "RIGHT";
    }
});

// CHECK COLLISION
function collision(head, body) {

    // Wall collision
    if (
        head.x < 0 ||
        head.y < 0 ||
        head.x >= canvas.width ||
        head.y >= canvas.height
    )
    {
        return true;
    }
    // Snake body collision
    for (let part of body) {
        if (head.x === part.x && head.y === part.y) {
            return true;
        }
    }
    return false;
}

// MAIN GAME LOOP
function gameLoop() {
    drawGame();

    // Get current snake head
    let head = {
        x: snake[0].x,
        y: snake[0].y
    };

    // Move head
    if (direction === "UP") {
        head.y -= box;
    }
    else if (direction === "DOWN") {
        head.y += box;
    }
    else if (direction === "LEFT") {
        head.x -= box;
    }
    else if (direction === "RIGHT") {
        head.x += box;
    }

    // Check whether food is eaten
    const ateFood = head.x === food.x && head.y === food.y;

    // Allow moving into the old tail position
    const bodyToCheck = ateFood ? snake : snake.slice(0, -1);

    // Check collision
    if (collision(head, bodyToCheck)) {

        endGame();
        return;
    }

    // Add new head
    snake.unshift(head);
    if (ateFood) {

        score++;
        scoreElement.textContent = score;

        generateFood();

    } else {

        // Remove last body segment
        snake.pop();
    }

}

// GAME OVER
function endGame() {

    gameOver = true;

    clearInterval(gameInterval);

    ctx.fillStyle = "rgba(0, 0, 0, 0.75)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "red";
    ctx.font = "bold 45px Arial";
    ctx.textAlign = "center";

    ctx.fillText(
        "GAME OVER",
        canvas.width / 2,
        canvas.height / 2
    );

    ctx.fillStyle = "white";
    ctx.font = "22px Arial";

    ctx.fillText(
        "Your Score: " + score,
        canvas.width / 2,
        canvas.height / 2 + 45
    );

    ctx.textAlign = "left";
}

// RESTART BUTTON
restartBtn.addEventListener("click", startGame);

startGame();