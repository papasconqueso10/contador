const valor1 = document.getElementById("valor1");
const valor2 = document.getElementById("valor2");
const valor3 = document.getElementById("valor3");
const contador1 = document.getElementById("contador1");
const contador2 = document.getElementById("contador2");
const contador3 = document.getElementById("contador3");
const contadorSeleccionadoTexto = document.getElementById("contadorSeleccionadoTexto");

const botonSumar = document.getElementById("btnSumar");
const botonRestar = document.getElementById("btnRestar");
const botonReset = document.getElementById("btnResetear");
const botonAleatorio = document.getElementById("btnAleatorio");

let contadorSeleccionado = 1;

function actualizarValorUI(id, valor) {
    if (id === 1) {
        valor1.textContent = valor;
    }

    if (id === 2) {
        valor2.textContent = valor;
    }

    if (id === 3) {
        valor3.textContent = valor;
    }
}

async function cargarValor() {
    const respuesta = await fetch("/contador");
    const datos = await respuesta.json();

    datos.forEach((contador) => {
        if (contador.id === 1) {
            valor1.textContent = contador.valor;
        }

        if (contador.id === 2) {
            valor2.textContent = contador.valor;
        }

        if (contador.id === 3) {
            valor3.textContent = contador.valor;
        }
    });
}

function seleccionarContador(id, nombre) {
    contadorSeleccionado = id;

    contador1.classList.remove("activo");
    contador2.classList.remove("activo");
    contador3.classList.remove("activo");

    if (id === 1) {
        contador1.classList.add("activo");
    }

    if (id === 2) {
        contador2.classList.add("activo");
    }

    if (id === 3) {
        contador3.classList.add("activo");
    }

    contadorSeleccionadoTexto.textContent = "Contador seleccionado: " + nombre;

    console.log("[FRONTEND] Contador seleccionado:", id, nombre);
}

async function sumarUno() {
    const respuesta = await fetch(`/contador/${contadorSeleccionado}`, {
        method: "POST",
    });
    
    const datos = await respuesta.json();
    actualizarValorUI(datos.id, datos.valor);
}

async function restarUno() {
    const respuesta = await fetch(`/contador/${contadorSeleccionado}/restar`, {
        method: "POST",
    });

    const datos = await respuesta.json();
    actualizarValorUI(datos.id, datos.valor);
}

async function resetearContador() {
    const respuesta = await fetch(`/contador/${contadorSeleccionado}/reset`, {
        method: "POST",
    });

    const datos = await respuesta.json();
    actualizarValorUI(datos.id, datos.valor);
}

async function aleatorioContador() {
    const respuesta = await fetch(`/contador/${contadorSeleccionado}/aleatorio`, {
        method: "POST",
    });

    const datos = await respuesta.json();
    actualizarValorUI(datos.id, datos.valor);
}

contador1.addEventListener("click", () => seleccionarContador(1, "Contador A"));
contador2.addEventListener("click", () => seleccionarContador(2, "Contador B"));
contador3.addEventListener("click", () => seleccionarContador(3, "Contador C"));

botonSumar.addEventListener("click", sumarUno);
botonRestar.addEventListener("click", restarUno);
botonReset.addEventListener("click", resetearContador);
botonAleatorio.addEventListener("click", aleatorioContador);

cargarValor();