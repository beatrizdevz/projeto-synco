import { CONFIG, state } from './state.js';
import { mudarStatus } from './app.js';

export function atualizarTela() {
    document.getElementById('val-produzidas').innerText = state.pecas;

    let pct = Math.floor((state.pecas / CONFIG.META) * 100);
    document.getElementById('txt-percent').innerText = pct + "%";
    
    let width = pct > 100 ? 100 : pct;
    const barFill = document.getElementById('bar-fill');
    barFill.style.width = width + "%";

    if(pct >= 100) barFill.style.backgroundColor = "#16a34a";
    else barFill.style.backgroundColor = "#27272a";

    atualizarDisplayCiclo();
}

export function atualizarDisplaysTempo() {
    let h = Math.floor(state.segundosDia / 3600);
    let m = Math.floor((state.segundosDia % 3600) / 60);
    let s = state.segundosDia % 60;
    document.getElementById('txt-tempo-total').innerText = 
        `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}

export function atualizarRelogio() {
    let total = 28800 + state.segundosDia;
    let h = Math.floor((total % 86400) / 3600);
    let m = Math.floor((total % 3600) / 60);
    document.getElementById('relogio-atual').innerText = 
        String(h).padStart(2,'0') + ":" + String(m).padStart(2,'0');
}

export function atualizarDisplayCiclo() {
    let h = Math.floor(state.segundosAtivos / 3600);
    let m = Math.floor((state.segundosAtivos % 3600) / 60);
    let s = state.segundosAtivos % 60;
    document.getElementById('txt-tempo-ativo').innerText = `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;

    if(state.pecas > 0) {
        let media = Math.floor(state.segundosAtivos / state.pecas);
        let mm = Math.floor(media / 60);
        let ss = media % 60;
        document.getElementById('txt-ciclo').innerText = `${String(mm).padStart(2,'0')}:${String(ss).padStart(2,'0')}`;
    } else {
        document.getElementById('txt-ciclo').innerText = "00:00";
    }
}

export function mudarStatusVisual() {
    const selStatus = document.getElementById('sel-status').value;
    const badge = document.getElementById('badge-status');

    if(selStatus === 'produzindo') {
        badge.innerText = "EM PRODUÇÃO";
        badge.style.background = "#dcfce7"; badge.style.color = "#166534"; badge.style.borderColor = "#166534";
    } else if (selStatus === 'parada') {
        badge.innerText = "EM PAUSA";
        badge.style.background = "#fee2e2"; badge.style.color = "#991b1b"; badge.style.borderColor = "#991b1b";
    } else {
        badge.innerText = "EM MANUTENÇÃO";
        badge.style.background = "#fef9c3"; badge.style.color = "#854d0e"; badge.style.borderColor = "#854d0e";
    }
}

export function limparAlertasVisual() {
    document.getElementById('lista-alertas').innerHTML = '<div id="msg-sem-alertas" style="text-align: center; color: #999; margin-top: 20px;">Nenhum alerta.</div>';
    document.getElementById('toast-container').innerHTML = '';

    document.getElementById('sel-status').value = "produzindo";
    mudarStatus(); 
}

export function adicionarAlertaLista(msg, hora) {
    let lista = document.getElementById('lista-alertas');
    let msgVazia = document.getElementById('msg-sem-alertas');
    if(msgVazia) msgVazia.style.display = 'none';

    let item = document.createElement('div');
    item.className = 'alert-item';
    item.innerHTML = `<span>${msg}</span> <span>${hora}</span>`;
    lista.prepend(item);
}