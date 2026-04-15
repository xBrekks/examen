let listaGastos = [];

const form = document.getElementById("formGasto");
const nombreInput = document.getElementById("nombreGasto");
const montoInput = document.getElementById("montoGasto");
const error = document.getElementById("error");
const totalDisplay = document.getElementById("totalDisplay");

let datosGuardados = localStorage.getItem("gastos");

if (datosGuardados) {
    listaGastos = JSON.parse(datosGuardados);
    calcularTotal();
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let nombre = nombreInput.value.trim();
    let monto = Number(montoInput.value);

    if (nombre.length < 3) {
        error.textContent = "Nombre muy corto";
        return;
    }

    if (monto <= 0) {
        error.textContent = "Monto inválido";
        return;
    }

    error.textContent = "";

    let gasto = {
        nombre: nombre,
        monto: monto
    };

    listaGastos.push(gasto);

    localStorage.setItem("gastos", JSON.stringify(listaGastos));

    nombreInput.value = "";
    montoInput.value = "";

    calcularTotal();
});

function calcularTotal() {
    let total = 0;

    for (let i = 0; i < listaGastos.length; i++) {
        total = total + listaGastos[i].monto;
    }

    totalDisplay.textContent = total;
}