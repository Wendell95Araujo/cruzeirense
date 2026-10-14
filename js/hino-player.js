// Player da melodia do hino via Web Audio API.
// Sorteia um estilo a cada vez que toca. Para quando chamado stop().
import { BPM, MELODIA } from "./melodia.js";

// Definicao dos estilos (timbre + envelope + duracao relativa da nota)
const ESTILOS = {
  caixinha: {
    nome: "Caixinha de música",
    type: "triangle",
    gain: 0.22,
    attack: 0.005,
    decay: 0.35,     // decai rapido (pluck)
    sustain: 0.0,
    gateRatio: 0.9,
  },
  bit8: {
    nome: "8-bit",
    type: "square",
    gain: 0.14,
    attack: 0.005,
    decay: 0.05,
    sustain: 0.8,
    gateRatio: 0.85,
  },
  sininho: {
    nome: "Sininho",
    type: "sine",
    gain: 0.28,
    attack: 0.004,
    decay: 0.5,
    sustain: 0.0,
    gateRatio: 0.95,
    harmonico: true, // adiciona 2a voz uma oitava acima
  },
  orgao: {
    nome: "Órgão de estádio",
    type: "sawtooth",
    gain: 0.12,
    attack: 0.02,
    decay: 0.05,
    sustain: 0.9,
    gateRatio: 0.98,
  },
};

const NOMES = Object.keys(ESTILOS);

// Teto de volume geral (0 a 1). Mantem o som agradavel ao clicar.
const VOLUME_MAX = 0.5;

export class HinoPlayer {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.timers = [];
    this.tocando = false;
    this.estiloAtual = null;
  }

  _ensureCtx() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.master = this.ctx.createGain();
      this.master.gain.value = VOLUME_MAX;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") this.ctx.resume();
  }

  sortearEstilo() {
    const nome = NOMES[Math.floor(Math.random() * NOMES.length)];
    return nome;
  }

  _tocarNota(estilo, freq, inicio, dur) {
    if (freq <= 0) return; // pausa
    const gate = dur * estilo.gateRatio;

    const envGain = this.ctx.createGain();
    envGain.connect(this.master);

    const g = envGain.gain;
    const pico = estilo.gain;
    const sustainLevel = pico * estilo.sustain;
    g.setValueAtTime(0, inicio);
    g.linearRampToValueAtTime(pico, inicio + estilo.attack);
    if (estilo.sustain > 0) {
      g.linearRampToValueAtTime(sustainLevel, inicio + estilo.attack + estilo.decay);
      g.setValueAtTime(sustainLevel, inicio + gate);
    } else {
      g.exponentialRampToValueAtTime(0.0001, inicio + Math.max(estilo.decay, gate));
    }
    g.linearRampToValueAtTime(0, inicio + Math.max(gate, estilo.attack + estilo.decay) + 0.02);

    const criarOsc = (frequencia, ganhoRel) => {
      const osc = this.ctx.createOscillator();
      osc.type = estilo.type;
      osc.frequency.value = frequencia;
      if (ganhoRel !== 1) {
        const sub = this.ctx.createGain();
        sub.gain.value = ganhoRel;
        osc.connect(sub);
        sub.connect(envGain);
      } else {
        osc.connect(envGain);
      }
      osc.start(inicio);
      osc.stop(inicio + Math.max(gate, estilo.decay) + 0.1);
    };

    criarOsc(freq, 1);
    if (estilo.harmonico) criarOsc(freq * 2, 0.35);
  }

  play() {
    this._ensureCtx();
    this.stop(); // reinicia caso ja estivesse tocando

    const nomeEstilo = this.sortearEstilo();
    const estilo = ESTILOS[nomeEstilo];
    this.estiloAtual = estilo.nome;
    this.tocando = true;

    const segPorBatida = 60 / BPM;
    let t = this.ctx.currentTime + 0.08;

    for (const nota of MELODIA) {
      const dur = nota.beats * segPorBatida;
      this._tocarNota(estilo, nota.freq, t, dur);
      t += dur;
    }

    // agenda o fim (para liberar o estado tocando)
    const fimMs = (t - this.ctx.currentTime) * 1000;
    const fim = setTimeout(() => {
      this.tocando = false;
    }, fimMs);
    this.timers.push(fim);

    return estilo.nome;
  }

  stop() {
    this.timers.forEach(clearTimeout);
    this.timers = [];
    if (this.ctx && this.master) {
      // corta o som suavemente e recria o master para silenciar osciladores agendados
      const agora = this.ctx.currentTime;
      try {
        this.master.gain.cancelScheduledValues(agora);
        this.master.gain.setValueAtTime(this.master.gain.value, agora);
        this.master.gain.linearRampToValueAtTime(0, agora + 0.06);
      } catch (e) { /* noop */ }
      const antigo = this.master;
      setTimeout(() => { try { antigo.disconnect(); } catch (e) {} }, 120);
      this.master = this.ctx.createGain();
      this.master.gain.value = VOLUME_MAX;
      this.master.connect(this.ctx.destination);
    }
    this.tocando = false;
  }
}
