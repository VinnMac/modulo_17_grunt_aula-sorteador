document.addEventListener('DOMContentLoaded', function() {
    let qntClick = 0;
    document.getElementById('form-sorteador').addEventListener('submit', function(evento) {
        evento.preventDefault();
        let numeroMaximo = document.getElementById('numero-maximo').value;
        numeroMaximo = parseInt(numeroMaximo);

        let numeroAleatorio = Math.random() * numeroMaximo + 1;
    numeroAleatorio = Math.floor(numeroAleatorio);
        
        qntClick++; 
        document.getElementById('qnt-click').innerText = qntClick;
        document.getElementById('resultado-valor').innerText = numeroAleatorio;
        document.querySelector('.resultado').style.display = 'block';
    })
})