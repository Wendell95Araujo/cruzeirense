import { HinoPlayer } from "./hino-player.js";

const cruzeirense = document.getElementById("switch-shadow__cruzeirense");
const jogo = document.getElementById("switch-shadow__jogo");
const feliz = document.getElementById("switch-shadow__feliz");

const containerFeliz = feliz.closest(".switch__container");

const hino = new HinoPlayer();

feliz.addEventListener("change", () => {
  if (feliz.checked) {
    cruzeirense.checked = false;
    jogo.checked = false;
    hino.stop();
    comemorar();
    pular(containerFeliz);
  }
});

cruzeirense.addEventListener("change", () => {
  if (cruzeirense.checked) {
    derrubarFeliz();
    hino.play(); // toca a melodia num estilo sorteado
  } else {
    hino.stop();
  }
});

jogo.addEventListener("change", () => {
  if (jogo.checked) {
    derrubarFeliz();
  }
});

// A felicidade "cai" quando você assume ser cruzeirense/estar vendo o jogo
function derrubarFeliz() {
  const estavaFeliz = feliz.checked;
  feliz.checked = false;
  if (estavaFeliz) {
    sofrer();
    tremer(containerFeliz);
  }
}

/* ---------- Efeitos ---------- */

// Chuva de estrelas (felicidade)
function comemorar() {
  chuvaDeEmojis("⭐", 18, "cair");
}

// Chuva de lágrimas (sofrimento)
function sofrer() {
  chuvaDeEmojis("😭", 10, "cair");
  chuvaDeEmojis("💧", 10, "cair");
}

function chuvaDeEmojis(emoji, total, animacao) {
  for (let i = 0; i < total; i++) {
    const el = document.createElement("span");
    el.className = "emoji-confete";
    el.textContent = emoji;
    el.style.left = Math.random() * 100 + "vw";
    el.style.animationName = animacao;
    el.style.animationDuration = 1.4 + Math.random() * 0.8 + "s";
    el.style.animationDelay = Math.random() * 0.3 + "s";
    el.style.fontSize = 16 + Math.random() * 24 + "px";
    document.body.appendChild(el);
    el.addEventListener("animationend", () => el.remove());
  }
}

// Pulo alegre
function pular(el) {
  reiniciarAnimacao(el, "pulo");
}

// Tremida de frustração
function tremer(el) {
  reiniciarAnimacao(el, "tremer");
}

function reiniciarAnimacao(el, classe) {
  el.classList.remove(classe);
  // força o reflow para a animação poder tocar de novo
  void el.offsetWidth;
  el.classList.add(classe);
  el.addEventListener(
    "animationend",
    () => el.classList.remove(classe),
    { once: true }
  );
}

/* ---------- Céu estrelado: estrelas cadentes ---------- */
const ceu = document.querySelector(".bg-stars");

function estrelaCadente() {
  if (!ceu) return;
  const el = document.createElement("span");
  el.className = "estrela-cadente";
  // começa em algum ponto do topo/direita da tela
  el.style.setProperty("--inicio-x", 55 + Math.random() * 40 + "%");
  el.style.setProperty("--inicio-y", Math.random() * 25 + "%");
  el.style.animationDuration = 2.2 + Math.random() * 1 + "s";
  ceu.appendChild(el);
  el.addEventListener("animationend", () => el.remove());
}

// dispara uma estrela cadente a cada 4-9s
function agendarCadente() {
  const atraso = 4000 + Math.random() * 5000;
  setTimeout(() => {
    estrelaCadente();
    agendarCadente();
  }, atraso);
}
agendarCadente();
