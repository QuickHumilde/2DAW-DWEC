"use strict"
{
    /* Enviar formulario mediante correo */
    let formulario = document.querySelector("#idForm");

    formulario.addEventListener("submit", function(e) {
        e.preventDefault();
        const dni = document.querySelector("#idDni");
        if(validarDNI(dni)){
            mostrarMensajeError("El DNI no es valido", dni);
        } else {
            formulario.submit();
        }
        
    })

    formulario.addEventListener("blur", function(e) {
        const dni = document.querySelector("#idDni");
    })

    const mostrarMensajeError = function(mensaje, elemento) {
        const alerta = document.createElement("p");
        alerta.innerHTML = mensaje;
        alerta.classList.add("error")

        elemento.insertAdjacentElement("afterend", alerta);
        setTimeout(() => {
            alerta.remove();
        },3000)
    }

    const validarDNI = (dni) => {
        dni = dni.toUpperCase().trim();
        let valido = false;
        const letras = "TRWAGMYFPDXBNJZSQVHLCKE";

        if (/^\d{8}[A-Z]$/.test(dni)) {
            const numero = parseInt(dni.substring(0, 8), 10);
            const letra = dni.charAt(8);
        
            if( letras[numero % 23] === letra){
                valido = true;
            }

        } 
        return valido;

    }
}