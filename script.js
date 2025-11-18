// Exemplo simples: alerta ao carregar o site
window.onload = function() {
    console.log("Site da Professora carregado!");
};

function mostrarCard(secao) {
    // esconder todos os cards
    document.querySelectorAll('.info-card').forEach(c => c.style.display = 'none');

    // mostrar card específico
    document.querySelector(`#card-${secao}`).style.display = 'block';

    // rolar suavemente até o card
    document.querySelector(`#card-${secao}`).scrollIntoView({ behavior: 'smooth' });
}

document.getElementById("formContato").addEventListener("submit", function(event) {
    event.preventDefault();
    document.getElementById("alertSucesso").classList.remove("d-none");
});

