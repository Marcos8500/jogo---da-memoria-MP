const menu = document.getElementById("menu");
const jogo = document.getElementById("jogo");
const tabuleiro = document.getElementById("tabuleiro");
const tentativasSpan = document.getElementById("tentativas");
const tempoSpan = document.getElementById("tempo");
const vitoriaDiv = document.getElementById("vitoria");
const recordeTexto = document.getElementById("recorde");

let emojis = ["🍎","🍌","🍇","🍓","🍍","🥝","🍒","🍉"];

let cartas, primeiraCarta, segundaCarta;
let travar, tentativas, acertos;
let tempo = 0;
let cronometro;

const somClique = new Audio("https://www.soundjay.com/button/sounds/button-16.mp3");

function iniciarJogo() {
  menu.classList.add("hidden");
  jogo.classList.remove("hidden");
  iniciarPartida();
}

function iniciarPartida() {
  tabuleiro.innerHTML = "";
  cartas = [...emojis, ...emojis];
  cartas.sort(() => Math.random() - 0.5);

  primeiraCarta = null;
  segundaCarta = null;
  travar = false;
  tentativas = 0;
  acertos = 0;
  tempo = 0;

  tentativasSpan.textContent = 0;
  tempoSpan.textContent = 0;
  vitoriaDiv.classList.add("hidden");

  clearInterval(cronometro);
  cronometro = setInterval(() => {
    tempo++;
    tempoSpan.textContent = tempo;
  }, 1000);

  cartas.forEach((emoji) => {
    const carta = document.createElement("div");
    carta.classList.add("carta");
    carta.dataset.emoji = emoji;
    carta.innerHTML = "?";

    carta.addEventListener("click", virarCarta);
    tabuleiro.appendChild(carta);
  });
}

function virarCarta() {
  if (travar) return;
  if (this.classList.contains("virada") || this.classList.contains("acertou")) return;

  somClique.play();

  this.classList.add("virada");
  this.innerHTML = this.dataset.emoji;

  if (!primeiraCarta) {
    primeiraCarta = this;
  } else {
    segundaCarta = this;
    travar = true;
    tentativas++;
    tentativasSpan.textContent = tentativas;

    verificarPar();
  }
}

function verificarPar() {
  if (primeiraCarta.dataset.emoji === segundaCarta.dataset.emoji) {
    primeiraCarta.classList.add("acertou");
    segundaCarta.classList.add("acertou");

    acertos++;
    resetar();

    if (acertos === emojis.length) {
      clearInterval(cronometro);
      mostrarRecorde();
      vitoriaDiv.classList.remove("hidden");
    }
  } else {
    setTimeout(() => {
      primeiraCarta.classList.remove("virada");
      segundaCarta.classList.remove("virada");

      primeiraCarta.innerHTML = "?";
      segundaCarta.innerHTML = "?";

      resetar();
    }, 800);
  }
}

function mostrarRecorde() {
  let melhorTempo = localStorage.getItem("recorde");

  if (!melhorTempo || tempo < melhorTempo) {
    localStorage.setItem("recorde", tempo);
    recordeTexto.textContent = "🏆 Novo recorde: " + tempo + "s!";
  } else {
    recordeTexto.textContent = "⏱️ Seu tempo: " + tempo + "s | Recorde: " + melhorTempo + "s";
  }
}

function resetar() {
  primeiraCarta = null;
  segundaCarta = null;
  travar = false;
}

function reiniciar() {
  iniciarPartida();
}
