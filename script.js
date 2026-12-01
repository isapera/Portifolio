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

let mouseX = null;
let mouseY = null;
let ultimoGlitterMovimento = 0;
const simbolosGlitter = ["✦", "✧", "•", "⋆"];

document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    const agora = Date.now();
    if (agora - ultimoGlitterMovimento < 35) return;
    ultimoGlitterMovimento = agora;
    criarParticulaGlitter(mouseX, mouseY);
});

setInterval(() => {
    if (mouseX === null || mouseY === null) return;
    criarParticulaGlitter(mouseX, mouseY);
}, 140);

function criarParticulaGlitter(x, y) {
    const corRosa = getComputedStyle(document.body).getPropertyValue("--rosa").trim() || "#E06FA4";
    const brilho = document.createElement("span");
    brilho.classList.add("particula-glitter");
    brilho.textContent = simbolosGlitter[Math.floor(Math.random() * simbolosGlitter.length)];
    const tamanho = Math.random() * 10 + 8;
    const offsetX = (Math.random() - 0.5) * 18;
    const offsetY = (Math.random() - 0.5) * 18;
    const driftX = (Math.random() - 0.5) * 30;

    brilho.style.left = `${x + offsetX}px`;
    brilho.style.top = `${y + offsetY}px`;
    brilho.style.fontSize = `${tamanho}px`;
    brilho.style.color = corRosa;
    brilho.style.textShadow = `0 0 6px ${corRosa}`;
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
