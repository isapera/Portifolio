const corpo = document.body;
const alternarTema = document.getElementById("alternarTema");
const alternarTemaFlutuante = document.getElementById("alternarTemaFlutuante");

function atualizarInterfaceTema(eModoClaro) {
    const icone = eModoClaro ? "⏾" : "☀";
    const texto = eModoClaro ? "Modo Noturno" : "Modo Claro";

    if (alternarTema) {
        alternarTema.querySelector(".icone-alternar-tema").textContent = icone;
    }
    if (alternarTemaFlutuante) {
        alternarTemaFlutuante.querySelector(".icone-alternar-tema").textContent = icone;
        alternarTemaFlutuante.querySelector(".texto-alternar-tema").textContent = texto;
    }
}

function alternarModoTema() {
    const eModoClaro = corpo.classList.toggle("modo-claro");
    localStorage.setItem("tema", eModoClaro ? "claro" : "escuro");
    atualizarInterfaceTema(eModoClaro);
}

const temaSalvo = localStorage.getItem("tema");
if (temaSalvo === "claro") {
    corpo.classList.add("modo-claro");
    atualizarInterfaceTema(true);
} else {
    corpo.classList.remove("modo-claro");
    atualizarInterfaceTema(false);
}

alternarTema?.addEventListener("click", alternarModoTema);
alternarTemaFlutuante?.addEventListener("click", alternarModoTema);

const cabecalho = document.getElementById("cabecalho");
const botaoMenu = document.getElementById("botaoMenu");
const menuFlutuante = document.getElementById("menuFlutuante");

if (botaoMenu && menuFlutuante) {
    botaoMenu.addEventListener("click", (e) => {
        e.stopPropagation();
        const eAberto = menuFlutuante.classList.toggle("aberto");
        botaoMenu.setAttribute("aria-expanded", eAberto.toString());
    });

    document.addEventListener("click", (e) => {
        if (!menuFlutuante.contains(e.target) && !botaoMenu.contains(e.target)) {
            menuFlutuante.classList.remove("aberto");
            botaoMenu.setAttribute("aria-expanded", "false");
        }
    });

    menuFlutuante.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            menuFlutuante.classList.remove("aberto");
            botaoMenu.setAttribute("aria-expanded", "false");
        });
    });
}

const carrossel = document.getElementById("carrosselDev");
const projetoAnterior = document.getElementById("projetoAnterior");
const proximoProjeto = document.getElementById("proximoProjeto");

if (carrossel && projetoAnterior && proximoProjeto) {
    const distanciaRolagem = 365;

    projetoAnterior.addEventListener("click", () => {
        carrossel.scrollBy({ left: -distanciaRolagem, behavior: "smooth" });
    });

    proximoProjeto.addEventListener("click", () => {
        carrossel.scrollBy({ left: distanciaRolagem, behavior: "smooth" });
    });
}

let ultimaPosicaoScrollY = window.scrollY;

window.addEventListener("scroll", () => {
    const posicaoScrollAtualY = window.scrollY;

    if (posicaoScrollAtualY <= 20) {
        cabecalho?.classList.remove("cabecalho-oculto");
        botaoMenu?.classList.remove("mostrar");
        menuFlutuante?.classList.remove("aberto");
        botaoMenu?.setAttribute("aria-expanded", "false");
        ultimaPosicaoScrollY = posicaoScrollAtualY;
        return;
    }

    if (posicaoScrollAtualY > ultimaPosicaoScrollY) {
        cabecalho?.classList.add("cabecalho-oculto");
        botaoMenu?.classList.add("mostrar");
    } else if (posicaoScrollAtualY < ultimaPosicaoScrollY) {
        cabecalho?.classList.remove("cabecalho-oculto");
        botaoMenu?.classList.remove("mostrar");
        menuFlutuante?.classList.remove("aberto");
        botaoMenu?.setAttribute("aria-expanded", "false");
    }

    ultimaPosicaoScrollY = posicaoScrollAtualY;
});

let ultimoGlitter = 0;
const coresGlitter = ["#e06fa4", "#ff9ec9", "#ffd1e6", "#ffffff", "#ffe599"];
const simbolosGlitter = ["✦", "✧", "•", "⋆", "✨"];

document.addEventListener("mousemove", (e) => {
    const agora = Date.now();
    if (agora - ultimoGlitter < 25) return;
    ultimoGlitter = agora;
    criarParticulaGlitter(e.clientX, e.clientY);
});

function criarParticulaGlitter(x, y) {
    const brilho = document.createElement("span");
    brilho.classList.add("particula-glitter");
    brilho.textContent = simbolosGlitter[Math.floor(Math.random() * simbolosGlitter.length)];
    const cor = coresGlitter[Math.floor(Math.random() * coresGlitter.length)];
    const tamanho = Math.random() * 10 + 8;
    const offsetX = (Math.random() - 0.5) * 16;
    const offsetY = (Math.random() - 0.5) * 16;
    const driftX = (Math.random() - 0.5) * 30;

    brilho.style.left = `${x + offsetX}px`;
    brilho.style.top = `${y + offsetY}px`;
    brilho.style.fontSize = `${tamanho}px`;
    brilho.style.color = cor;
    brilho.style.textShadow = `0 0 6px ${cor}`;
    brilho.style.setProperty("--drift-x", `${driftX}px`);

    document.body.appendChild(brilho);

    setTimeout(() => {
        brilho.remove();
    }, 900);
}

    const elementoAnoAtual = document.getElementById("anoAtual");
if (elementoAnoAtual) {
    elementoAnoAtual.textContent = new Date().getFullYear();
}
