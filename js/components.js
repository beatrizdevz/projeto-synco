export function criarToast(titulo, msg, tipo) {
    let container = document.getElementById('toast-container');
    let div = document.createElement('div');
    div.className = 'toast';
    div.style.borderLeft = tipo === 'erro' ? '6px solid #ef4444' : '6px solid #22c55e';

    let icon = tipo === 'erro' ? '⚠️' : '✅';
    div.innerHTML = `<div class="toast-icon">${icon}</div><div class="toast-content"><strong>${titulo}</strong><div>${msg}</div></div>`;

    container.appendChild(div);

    setTimeout(() => {
        div.classList.add('toast-exit'); 
        div.addEventListener('animationend', () => {
            div.remove();
        });
    }, 4000);
}

export function abrirModal(titulo, desc, onConfirm) {
    document.getElementById('modal-title').innerText = titulo;
    document.getElementById('modal-desc').innerText = desc;
    document.getElementById('custom-modal').style.display = 'flex';
    
    let btnConfirm = document.getElementById('btn-confirm-action');
    let novoBtn = btnConfirm.cloneNode(true);
    btnConfirm.parentNode.replaceChild(novoBtn, btnConfirm);
    
    novoBtn.addEventListener('click', function() {
        onConfirm();
        fecharModal();
    });
}

export function fecharModal() {
    document.getElementById('custom-modal').style.display = 'none';
}