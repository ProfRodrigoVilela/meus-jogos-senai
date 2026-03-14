// Captura o elemento canvas do HTML através do seu ID para podermos desenhar nele
const cvs = document.getElementById("game");

// Define o contexto de renderização como 2D (duas dimensões)
const ctx = cvs.getContext("2d");

// Variáveis da Bola: x e y são as posições iniciais (centro da tela)
let x = 200, y = 150;

// dx e dy são as velocidades da bola (quantos pixels ela anda por frame nos eixos X e Y)
let dx = 2, dy = 2;

// Variável da Raquete: padY é a posição vertical inicial da raquete do jogador
let padY = 100;

// Função responsável por desenhar os elementos gráficos na tela
function draw() {
  // 1. Limpa o frame anterior inteiro para a bola não deixar um "rastro"
  ctx.clearRect(0, 0, cvs.width, cvs.height);
  
  // 2. Define a cor de preenchimento como branca
  ctx.fillStyle = "white";
  
  // 3. Desenha a raquete (x, y, largura, altura)
  ctx.fillRect(10, padY, 10, 50);
  
  // 4. Desenha a bola (criando um arco de 360 graus / 2 * PI radianos)
  ctx.beginPath();
  ctx.arc(x, y, 5, 0, Math.PI * 2);
  ctx.fill();
}

// Função principal que atualiza a lógica do jogo a cada frame
function update() {
  // Move a bola somando a velocidade à sua posição atual
  x += dx;
  y += dy;

  // Sistema de Colisão Simples:
  // Se a bola bater no teto (y < 0) ou no chão (y > altura do canvas), inverte a direção Y (*= -1)
  if(y < 0 || y > cvs.height) dy *= -1;
  
  // Se bater na parede esquerda (x < 0), inverte a direção X
  if(x < 0) dx *= -1;
  
  // Se bater na parede direita (x > largura do canvas), inverte a direção X
  if(x > cvs.width) dx *= -1;

  // Chama a função para desenhar tudo na nova posição
  draw();
  
  // Cria o loop infinito do jogo, pedindo ao navegador para chamar 'update' no próximo frame
  requestAnimationFrame(update);
}

// "Escutador" de eventos de teclado: verifica quando uma tecla é pressionada
document.addEventListener("keydown", (e) => {
  // Se for a seta para cima, diminui o Y da raquete (sobe 10 pixels)
  if(e.key === "ArrowUp") padY -= 10;
  
  // Se for a seta para baixo, aumenta o Y da raquete (desce 10 pixels)
  if(e.key === "ArrowDown") padY += 10;
});

// Dá o "pontapé inicial" chamando o update pela primeira vez
update();