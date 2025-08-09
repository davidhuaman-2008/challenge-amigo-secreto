let listaAmigos = [];
function asignarTextoElemento(selector, texto) {
    const elemento = document.querySelector(selector);
    elemento.innerHTML = texto;
}
function agregarAmigo() {
    const input = document.getElementById('amigo');
    const nombre = input.value.trim();

    if (nombre === '') {
        alert('Debes ingresar un nombre válido.');
        return;
    }
    if (listaAmigos.includes(nombre)) {
        alert('Ese nombre ya fue ingresado.');
        return;
    }
    listaAmigos.push(nombre);
    mostrarListaAmigos();
    limpiarInput();
}
function mostrarListaAmigos() {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';

    listaAmigos.forEach((amigo) => {
        const li = document.createElement('li');
        li.textContent = amigo;
        lista.appendChild(li);
    });
}
function limpiarInput() {
    document.getElementById('amigo').value = '';
}
function sortearAmigo() {
    if (listaAmigos.length < 1) {
        alert('Debes ingresar al menos un nombre.');
        return;
    }
    const indice = Math.floor(Math.random() * listaAmigos.length);
    const nombreSorteado = listaAmigos[indice];

    limpiarUI();
    mostrarResultado(nombreSorteado);
}
function limpiarUI() {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';
    limpiarInput();
}

function mostrarResultado(nombre) {
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = '';
    const li = document.createElement('li');
    li.textContent = `El amigo secreto es: ${nombre}`;
    resultado.appendChild(li);
}
