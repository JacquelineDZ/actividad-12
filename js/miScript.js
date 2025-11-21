const resumen = document.getElementById("resumen");
const agregarDinero = document.getElementById("agregarDinero");
const retirarDinero = document.getElementById("retirarDinero");


class Alcancia {

    constructor() {
        this.movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];
    }

    agregar(cantidad) {
        this.movimientos.push({
            tipo: "ahorro",
            cantidad,
        });
        this.guardar();
    }

    retirar(cantidad) {
        const total = this.calcularTotal();

        if (cantidad > total) {
            alert("No hay suficiente dinero en la alcancía.");
            return false;
        }

        this.movimientos.push({
            tipo: "retiro",
            cantidad,
    
        });

        this.guardar();
        return true;
    }

    calcularTotal() {
    let total = 0; // Empieza desde cero

    for (let i = 0; i < this.movimientos.length; i++) {

        let mov = this.movimientos[i]; 

        if (mov.tipo === "ahorro") {
            total = total + mov.cantidad; 
        } else {
            total = total - mov.cantidad;  
        }
    }

    return total;
}

    guardar() {
        localStorage.setItem("movimientos", JSON.stringify(this.movimientos));
    }

    generarResumen() {
    const total = this.calcularTotal();
    let resumen = `Total ahorrado: $${total} <br>`;

    for (let i = 0; i < this.movimientos.length; i++) {
        const mov = this.movimientos[i];

        resumen += `${mov.tipo}: $${mov.cantidad} <br>`;
    }

    return resumen;
}
}


const alcancia = new Alcancia();
resumen.innerHTML = alcancia.generarResumen();


agregarDinero.addEventListener("submit", function (e) {
    e.preventDefault();

    const cantidad = Number(document.getElementById("monto").value);
    alcancia.agregar(cantidad);

    resumen.innerHTML = alcancia.generarResumen();
});

retirarDinero.addEventListener("submit", function (e) {
    e.preventDefault();

    const cantidad = Number(document.getElementById("retiro").value);

    if (alcancia.retirar(cantidad)) {
        resumen.innerHTML = alcancia.generarResumen();
    }

    document.getElementById("retiro").value = "";
});
