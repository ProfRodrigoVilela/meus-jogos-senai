let pontos = 0;
let nivel = 1;

const ptsText = document.querySelector("#pts");
const lvlText = document.getElementById("lvl");

function clicar() {
  pontos += 1;
  ptsText.innerHTML = pontos;

  if(pontos === 10) {
    nivel++;
    lvlText.innerText = "Nível " + nivel;
    pontos = 0;
    ptsText.style.fontSize = "30px";
    lvlText.style.color = "red";
  }
}

function autoClick() {
  pontos += nivel;
  ptsText.innerText = pontos;
}

setInterval(autoClick, 1000);
