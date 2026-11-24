"use strict"
{

    let codigo = 0;
    let botonComenzar = document.createElement("button");
    botonComenzar.innerHTML = "Comenzar Saludos";

    document.body.appendChild(botonComenzar);

    botonComenzar.addEventListener("click", function(e) {
        botonComenzar.disabled = true;
        codigo = setInterval(fInterval, 5000);
        botonParar.disabled = false;
    })

    let botonParar = document.createElement("button");
    botonParar.innerHTML = "Parar Saludos";
    botonParar.disabled = true;

    botonComenzar.insertAdjacentElement("afterend", botonParar);

    botonParar.addEventListener("click", function(e) {
        botonComenzar.disabled = false;
        clearInterval(codigo);
        botonParar.disabled = true;
    })

    function fInterval () {
        alert("Buenos dias, buenas tardes y buenas noches.");
    };

}