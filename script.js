const canvas = document.getElementsByTagName("gamecanvas");
const ctx = canvas.getCotext("2d");
const scoreElement = document.getElementById("score");
const restartBtn = document.getElementById("restartBtn");

const box =20;
const totalColumns = canvas.width/box;
const totalRows = canvas.height/box;

let snake;
let food;
let score;
let gameOver;
let gameInterval;

function startGame(){
    clearInterval(gameOver);

    snake = [
        { x : 10*box, y : 10*box},
        { x : 9*box , y : 10*box},
        { x : 8*box, y : 10*box }
    ];
    // Initial direction
    direction = "RIGHT";

    // Initial score
    score = 0;
    scoreElement.textContent = score;

    gameOver = false;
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