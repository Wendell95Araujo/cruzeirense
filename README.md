<p align="center">
  <img src="assets/logo.png" alt="Escudo do Cruzeiro" width="120" />
</p>

<h1 align="center">E aí, como você tá?</h1>

<p align="center">
  Uma brincadeira de torcedor: três interruptores, um hino e muita estrela cadente. 💙<br/>
  <a href="https://wendell95araujo.github.io/cruzeirense/">🌐 Ver online</a>
</p>

---

## Como funciona

A página tem três interruptores:

| Interruptor | O que acontece |
|---|---|
| **Sou cruzeirense** | Toca o hino do Cruzeiro. Se você estava "feliz", a felicidade cai, com chuva de lágrimas. |
| **Assistindo jogo do Cruzeiro** | Também derruba o "feliz". |
| **Feliz** | Desliga os outros dois, para o hino e solta uma chuva de estrelas. |

Ou seja: não dá para ser cruzeirense, assistir ao jogo e estar feliz ao mesmo tempo. 😅

## Detalhes

- **Hino sem arquivo de áudio:** a melodia fica em `js/melodia.js` (notas e durações extraídas de um MusicXML) e é tocada pela **Web Audio API**. A cada vez que toca, um estilo é sorteado: caixinha de música, 8-bit, sininho ou órgão de estádio.
- **Efeitos:** chuva de emojis, pulo alegre, tremida de frustração e estrelas cadentes no fundo.
- **Sem dependências:** HTML, CSS e JavaScript puros (ES Modules). Não precisa de build.

## Tecnologias

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)

## Como rodar

Os arquivos JavaScript usam módulos, então é preciso abrir por um servidor local (abrir o `index.html` direto no navegador não funciona):

```bash
npx http-server -p 5500 -c-1
```

Depois acesse `http://localhost:5500`.

## Estrutura

```
index.html
assets/logo.png
css/            reset.css, style.css
js/
  script.js        interruptores, efeitos e estrelas cadentes
  hino-player.js   player da melodia (Web Audio API)
  melodia.js       notas e andamento do hino
```

---

<p align="center">
  Feito por <a href="https://github.com/Wendell95Araujo">Wendell Araujo</a> 💙
</p>
