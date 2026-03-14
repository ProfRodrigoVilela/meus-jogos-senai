let px = 150, itemY = 0, itemX = 150;
let score = 0;

const player = document.getElementById("player");
const item = document.getElementById("item");

function update() {
  itemY += 5;

  if(itemY > 300) {
    itemY = 0;
    itemX = Math.random() * 290;
  }

  if(itemY > 270 && Math.abs(px - itemX) < 30) {
    score++;
    itemY = 0;
    console.log(score);
  }

  player.style.left = px + "px";
  item.style.top = itemY + "px";
  item.style.left = itemX + "px";

  requestAnimationFrame(update);
}

document.addEventListener("keydown", (e) => {
  if(e.key === "ArrowLeft") px -= 10;
  if(e.key === "ArrowRight") px += 10;
});

function start() {
  update();
}
