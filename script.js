// --- 1. LÓGICA DE VALIDAÇÃO DA CAPA ---
function verificarSenha() {
    const input = document.getElementById('campo-senha').value.trim().toLowerCase();
    const erro = document.getElementById('erro-mensagem');
    const iconeCadeado = document.getElementById('cadeado-icone');

    if (input === "maria") {
        iconeCadeado.innerText = "🔓";
        iconeCadeado.style.transform = "scale(1.2)";
        setTimeout(() => {
            document.getElementById('tela-trancada').classList.add('hidden');
            document.getElementById('tela-aberta').classList.remove('hidden');
        }, 500);
    } else {
        erro.classList.remove('hidden');
        erro.style.animation = "float 0.2s 3"; // Efeito vibrar discreto
    }
}

document.getElementById('campo-senha').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') verificarSenha();
});


// --- 2. CONTROLE FLUIDO DA VIRADA 3D ---
const folhaMovel3D = document.getElementById('folha-voadora');

function avancarPagina() {
    folhaMovel3D.classList.add('virada');
}

function voltarPagina() {
    folhaMovel3D.classList.remove('virada');
}


// --- 3. DESCOLAREI DOS ADESIVOS DE ATIVIDADES ---
function removerSticker(stickerElement) {
    // Efeito realista de descolar voando para cima
    stickerElement.style.opacity = "0";
    stickerElement.style.transform = "scale(0.4) translateY(-25px) rotate(20deg)";
    stickerElement.style.pointerEvents = "none";
    
    setTimeout(() => {
        const conteudoOculto = stickerElement.nextElementSibling;
        if (conteudoOculto) {
            conteudoOculto.classList.remove('hidden');
        }
        stickerElement.remove();
    }, 250);
}

// Efeito clean para sumir com as tags de skills
function removerStickerTag(tagElement) {
    tagElement.style.opacity = "0";
    tagElement.style.transform = "scale(0.2) rotate(-10deg)";
    setTimeout(() => {
        tagElement.remove();
    }, 200);
}