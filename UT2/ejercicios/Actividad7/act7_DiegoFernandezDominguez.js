
"use strict"
{

    const numDni = 9999;

    document.body.addEventListener("keydown", function(e) {
        console.log(e.key.toUpperCase());
        document.body.innerHTML = "";
        let contador = 0;
        let parrafo = document.createElement("p");
        let lista = document.createElement("select");

        for (let i = 1; i <= numDni; i++) {
            if (calcularLetraDNI(i) === e.key.toUpperCase()) {
                contador++;
                let opcion = document.createElement("option");
                opcion.innerHTML = i.toString().padStart(3+1, "0") + e.key.toUpperCase();
                lista.append(opcion);
            }
        }

        parrafo.innerHTML = "Hay " + contador +" DNIs con la letra " + e.key.toUpperCase();

        document.body.append(parrafo);
        document.body.append(lista);
    });

    function calcularLetraDNI(dni) {
        const letras = "TRWAGMYFPDXBNJZSQVHLCKE";
        let numero = String(dni).trim();

        if (!/^\d{1,8}$/.test(numero)) {
            return null;
        }

        let resto = Number(numero) % 23;
        return letras[resto];
    }

}
