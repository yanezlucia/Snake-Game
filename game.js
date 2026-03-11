const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreDisplay = document.getElementById("score");
const restartButton = document.getElementById("restartButton");

let snake = [
  { x: 200, y: 200 }
];

let dx = 20;
let dy = 0;

let food = {
  x: Math.floor(Math.random() * 20) * 20,
  y: Math.floor(Math.random() * 20) * 20
};

let score = 0;
let isGameOver = false;

document.addEventListener("keydown", changeDirection);

function changeDirection(event) {
  if (event.key === "ArrowUp" && dy === 0) {
    dx = 0;
    dy = -20;
  }

  if (event.key === "ArrowDown" && dy === 0) {
    dx = 0;
    dy = 20;
  }

  if (event.key === "ArrowLeft" && dx === 0) {
    dx = -20;
    dy = 0;
  }

  if (event.key === "ArrowRight" && dx === 0) {
    dx = 20;
    dy = 0;
  }
}

function drawGame() {
  if (isGameOver) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "red";
  ctx.fillRect(food.x, food.y, 20, 20);

  let head = {
    x: snake[0].x + dx,
    y: snake[0].y + dy
  };

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score++;
    scoreDisplay.textContent = score;
    generateFood();
  } else {
    snake.pop();
  }

  if (
    head.x < 0 ||
    head.x >= canvas.width ||
    head.y < 0 ||
    head.y >= canvas.height
  ) {
    isGameOver = true;
    alert("Game Over");
    return;
  }

  for (let i = 1; i < snake.length; i++) {
    if (head.x === snake[i].x && head.y === snake[i].y) {
      isGameOver = true;
      alert("Game Over");
      return;
    }
  }

  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i === 0 ? "lime" : "green";
    ctx.fillRect(snake[i].x, snake[i].y, 20, 20);
  }
}

function generateFood() {
  let valid = false;

  while (!valid) {
    let newX = Math.floor(Math.random() * 20) * 20;
    let newY = Math.floor(Math.random() * 20) * 20;

    valid = true;

    for (let i = 0; i < snake.length; i++) {
      if (snake[i].x === newX && snake[i].y === newY) {
        valid = false;
      }
    }

    if (valid) {
      food.x = newX;
      food.y = newY;
    }
  }
}

function restartGame() {
    snake = [{ x: 200, y: 200 }];
    dx = 20;
    dy = 0;
  
    score = 0;
    scoreDisplay.textContent = score;
  
    isGameOver = false;
  
    generateFood();
  
    clearInterval(gameLoop);
    gameLoop = setInterval(drawGame, 300);
  
}

restartButton.addEventListener("click", restartGame);

let gameLoop = setInterval(drawGame, 200);