const emojis = [
    "🐶",
    "🐶",
    "🙊",
    "🙊",
    "🐭",
    "🐭",
    "🦓",
    "🦓",
    "🐳",
    "🐳",
    "🦉",
    "🦉",
    "🦒",
    "🦒",
    "🐒",
    "🐒",
];
let opencards = [];


let shuffleEmojis = emojis.sort(() => Math.random() - 0.5);

for (let i = 0; i < shuffleEmojis.length; i++) {
    let box = document.createElement("div");
    box.className = "item";
    box.innerHTML = shuffleEmojis[i];
    box.onclick = handleClick; // Corrigido nome da função (maiúsculas importam!)
    document.querySelector(".game").appendChild(box);
}

function handleClick() {
    // Corrigido: 'classList' (com L maiúsculo)
    if (opencards.length < 2) {
        this.classList.add("boxOpen");
        opencards.push(this);
    }

    if (opencards.length === 2) {
        setTimeout(checkMatch, 500);
    }
}

function checkMatch() {
    if (opencards[0].innerHTML === opencards[1].innerHTML) {
        // Se forem iguais
        opencards[0].classList.add("boxMatch");
        opencards[1].classList.add("boxMatch");
    } else {
        // Se forem diferentes
        opencards[0].classList.remove("boxOpen");
        opencards[1].classList.remove("boxOpen");
    }

    // Limpa as cartas abertas
    opencards = [];

    // (Opcional) Verifica se o jogo terminou
    if (document.querySelectorAll(".boxMatch").length === emojis.length) {
        alert("🎉 Parabéns! Você venceu!");
    }
}