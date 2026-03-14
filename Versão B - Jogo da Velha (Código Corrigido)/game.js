const board = document.querySelector("#board");
const status = document.getElementById("status");

let turn = "X";
let winner = false;
const cells = [];

for(let i=0; i<9; i++) {
  let btn = document.createElement("button");
  btn.classList.add("cell");
  btn.onclick = () => play(i);
  board.appendChild(btn);
  cells.push(btn);
}

function play(i) {
  if(cells[i].innerText !== "" || winner) return;
  cells[i].innerText = turn;
  checkWin();
  turn = turn === "X" ? "O" : "X";
  if (!winner) status.innerText = "Vez do " + turn;
}

function checkWin() {
  const wins = [[1, 2],[3],,[3],[1],[2],,[2]];
  wins.forEach(w => {
    if(cells[w].innerText === turn && cells[w[1]].innerText === turn && cells[w[2]].innerText === turn) {
      winner = true;
      status.innerText = turn + " ganhou!";
    }
  });
}
