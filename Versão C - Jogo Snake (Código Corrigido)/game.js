const cvs = document.getElementById("snake");
const ctx = cvs.getContext("2d");

let snake = [{x: 200, y: 200}];
let dx = 10, dy = 0;
let food = {x: 50, y: 50};

function loop() {
  ctx.clearRect(0, 0, 400, 400);

  let head = {x: snake.x + dx, y: snake.y + dy};
  snake.unshift(head);

  if(head.x === food.x && head.y === food.y) {
    food.x = Math.floor(Math.random() * 40) * 10;
    food.y = Math.floor(Math.random() * 40) * 10;
  } else {
    snake.pop();
  }

  ctx.fillStyle = "black";
  snake.forEach(p => {
    ctx.fillRect(p.x, p.y, 10, 10);
  });

  ctx.fillStyle = "red";
  ctx.fillRect(food.x, food.y, 10, 10);

  setTimeout(loop, 100);
}

document.addEventListener("keydown", e => {
  if(e.key === "ArrowUp") { dx = 0; dy = -10; }
  if(e.key === "ArrowDown") { dx = 0; dy = 10; }
  if(e.key === "ArrowLeft") { dx = -10; dy = 0; }
  if(e.key === "ArrowRight") { dx = 10; dy = 0; }
});

loop();