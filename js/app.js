import { state, CONFIG } from './state.js';
import * as View from './view.js';
import * as Components from './components.js';

function verificarMeta() {
    if(state.pecas === CONFIG.META) {
        Components.criarToast("Parabéns!", "A meta de 200 unidades foi alcançada.", "sucesso");
    }
}

function novaPecaManual() {
    if(state.status !== 'produzindo') {
        Components.criarToast("ERRO", "A máquina precisa estar em produção para fabricar unidades.", "erro");
        return;
    }
    state.pecas++;
    verificarMeta();
    View.atualizarTela();
}

function mudarTurno() {
    let val = document.getElementById('sel-turno').value;
    if(val === "1") { 
        state.segundosDia = 6000; 
        state.pecas = 75; 
        state.segundosAtivos = 5700; 
    } else if (val === "2") { 
        state.segundosDia = 23400; 
        state.pecas = 130; 
        state.segundosAtivos = 22230; 
    } else { 
        state.segundosDia = 51300; 
        state.pecas = 195; 
        state.segundosAtivos = 48750; 
    }
    View.atualizarTela();
    View.atualizarRelogio();
    View.atualizarDisplaysTempo();
}

export function mudarStatus() {
    state.status = document.getElementById('sel-status').value;
    View.mudarStatusVisual();
}

function gerarAlerta() {
    let erro = document.getElementById('sel-erro').value;
    let hora = document.getElementById('relogio-atual').innerText;

    Components.criarToast("Falha Detectada", erro, "erro");
    View.adicionarAlertaLista(erro, hora);

    document.getElementById('sel-status').value = "manutencao";
    mudarStatus(); 
}

function confirmarReset() {
    Components.abrirModal(
        "Resetar Produção", 
        "Tem certeza que deseja resetar a produção? Isso fará a produção retornar para o início.", 
        
        function() {
            state.pecas = 0;
            state.segundosAtivos = 0;
            state.segundosDia = 0;
            View.limparAlertasVisual();
            
            document.getElementById('sel-status').value = "produzindo";
            mudarStatus();
            
            View.atualizarTela();
            View.atualizarDisplaysTempo();
            View.atualizarRelogio();
            
            Components.criarToast("Produção Resetada", "Toda a produção foi resetada.", "sucesso");
        }
    );
}

function agendarProximaPecaAutomatica() {
    const tempoAleatorio = Math.floor(Math.random() * (60000 - 45000 + 1) + 45000);
    
    clearTimeout(state.autoProducaoTimer);
    state.autoProducaoTimer = setTimeout(() => {
        if(state.status === 'produzindo') {
            state.pecas++;
            verificarMeta();
            View.atualizarTela();
        }
        agendarProximaPecaAutomatica();
    }, tempoAleatorio);
}

setInterval(() => {
    state.segundosDia++;
    View.atualizarRelogio();
    View.atualizarDisplaysTempo(); 

    if(state.status === 'produzindo') {
        state.segundosAtivos++;
        View.atualizarDisplayCiclo();
    }
}, 1000);


document.addEventListener('DOMContentLoaded', () => {
    View.atualizarTela();
    View.atualizarRelogio();
    View.atualizarDisplaysTempo();

    agendarProximaPecaAutomatica();

    document.getElementById('sel-turno').addEventListener('change', mudarTurno);
    document.getElementById('sel-status').addEventListener('change', mudarStatus);
    document.getElementById('btn-disparar-alerta').addEventListener('click', gerarAlerta);
    document.getElementById('btn-limpar-alertas').addEventListener('click', View.limparAlertasVisual);
    document.getElementById('btn-reset-prod').addEventListener('click', confirmarReset);
    document.getElementById('btn-finalizar-unidade').addEventListener('click', novaPecaManual);
    
    document.querySelector('.btn-modal-cancel').addEventListener('click', Components.fecharModal);
});