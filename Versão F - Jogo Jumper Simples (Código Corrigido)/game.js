const cvs = document.getElementById("jump");
const ctx = cvs.getContext("2d");

let px = 50, py = 150, vy = 0;
let isJumping = false;
let obsX = 500, score = 0;

function jump() {
  if(!isJumping) {
    vy = -10;
    isJumping = true;
  }
}

function update() {
  py += vy;
  vy += 0.5;

  if(py > 150) {
    py = 150;
    isJumping = false;
    vy = 0;
  }

  obsX -= 5;
  if(obsX < 0) {
    obsX = 500;
    score++;
    document.getElementById("score").innerText = "Score: " + score;
  }

  if(obsX > 30 && obsX < 70 && py > 130) {
    alert("Game Over");
    obsX = 500;
    score = 0;
  }

  ctx.clearRect(0, 0, 500, 200);
  ctx.fillStyle = "red";
  ctx.fillRect(px, py, 20, 20);
  ctx.fillStyle = "blue";
  ctx.fillRect(obsX, 130, 20, 20);

  requestAnimationFrame(update);
}

document.addEventListener("keydown", () => jump());
update();
