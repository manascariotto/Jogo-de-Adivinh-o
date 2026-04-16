// Configurações iniciais ao carregar a página [cite: 17]
let numeroSecreto = Math.floor(Math.random() * 100) + 1; // [cite: 18, 37]
let maxTentativas = 10; // [cite: 19]
let tentativasRestantes = maxTentativas; // [cite: 20]

const inputPalpite = document.getElementById('palpite');
const btnChutar = document.getElementById('btnChutar');
const msgDisplay = document.getElementById('mensagem');
const tentativasDisplay = document.getElementById('tentativas');
const btnReiniciar = document.getElementById('btnReiniciar');

// Lógica ao clicar no botão "Chutar" [cite: 21]
btnChutar.addEventListener('click', function() {
    const palpite = parseInt(inputPalpite.value); // [cite: 22, 38]

    // Validação do número [cite: 23, 39]
    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        msgDisplay.textContent = "Digite um número entre 1 e 100!";
        return;
    }

    tentativasRestantes--; // [cite: 28]
    tentativasDisplay.textContent = `Tentativas restantes: ${tentativasRestantes}`; // [cite: 29]

    // Comparação do palpite [cite: 24, 39]
    if (palpite === numeroSecreto) {
        msgDisplay.textContent = "Você acertou!"; // [cite: 25]
        encerrarJogo();
    } else if (tentativasRestantes === 0) {
        msgDisplay.textContent = `Você perdeu! O número secreto era ${numeroSecreto}`; // [cite: 30]
        encerrarJogo();
    } else if (palpite < numeroSecreto) {
        msgDisplay.textContent = "O número secreto é maior"; // [cite: 26]
    } else {
        msgDisplay.textContent = "O número secreto é menor"; // [cite: 27]
    }

    inputPalpite.value = '';
    inputPalpite.focus();
});

function encerrarJogo() {
    btnChutar.disabled = true;
    inputPalpite.disabled = true;
    btnReiniciar.style.display = "block";
}

btnReiniciar.addEventListener('click', () => {
    location.reload(); 
});