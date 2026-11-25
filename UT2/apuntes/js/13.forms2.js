"use strict"
{
    let formulario = document.querySelector("#idForm");

    formulario.addEventListener("submit", function(e) {
        
        e.preventDefault();
        const password = document.querySelector("#idPassword")
        let isValidPasswd = true;

        //compruebas si esta todo OK
        if(!validarContrasenya(password.value)){
            mostrarMensajeError("La contraseña no es valida", password);
            isValidPasswd = false;
        }

        const texto = document.querySelector("#idTexto");
        let isValidText = true;
        if(!validarTexto(texto.value)){
            mostrarMensajeError("La longitud debe estar entre 5 y 10", texto);
            isValidText = false;
        }


        const email = document.querySelector("#idEmail");
        let isValidEmail = true;
        if(!validarEmail(email.value)){
            mostrarMensajeError("El email no es correcto", email);
            isValidEmail = false;
        }


        if (isValidPasswd && isValidText && isValidEmail){
            formulario.submit();
        }
        

        //si no
            //mensaje de error 1
    })

    function validarTexto(texto) {
        return texto.length >= 5 && texto.length <= 10;
    }

    function validarEmail(email) {
        var validarEmail = /^[a-zA-Z][a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        return validarEmail.test(email);
    }

    function validarContrasenya(passwd) {
        const longitudValida = /^.{4,8}$/.test(passwd);
        const tieneMinuscula = /[a-zñ]/.test(passwd);
        const tieneMayuscula = /[A-ZÑ]/.test(passwd);
        const tieneNumero = /[0-9]/.test(passwd);
        //const tieneNumero = /\d/.test(passwd);
        const tieneCaracterEspecial = /[^a-zA-Z0-9ñÑ\s]/.test(passwd);

        return longitudValida && tieneMinuscula && tieneMayuscula && tieneNumero && tieneCaracterEspecial;
    }

    const mostrarMensajeError = function(mensaje, elemento) {
        const alerta = document.createElement("p");
        alerta.innerHTML = mensaje;
        alerta.classList.add("error")

        elemento.insertAdjacentElement("afterend", alerta);
        setTimeout(() => {
            alerta.remove();
        },3000)
    }
}