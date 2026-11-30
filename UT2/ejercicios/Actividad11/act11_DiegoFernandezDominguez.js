"use strict"
{
    let listaServidores=["terra.es","google.com","marca.es","yahoo.es"];

    let formulario = document.querySelector("#idForm");
    let p = document.createElement("p");
    formulario.insertAdjacentElement("afterend", p);

    formulario.addEventListener("submit", function(e){
        e.preventDefault();
        const email = document.querySelector("#idEmail").value;

        formulario.insertAdjacentElement("afterend", p);

        p.innerHTML = "El email introducido es valido"

        if (!validarCorreo(email)){
            p.innerHTML = "El email introducido NO es valido";
            return;
        }

        let emailArray =  email.split("@");
        
        if(!listaServidores.includes(emailArray[1])){
            p.innerHTML = "El email introducido NO es valido";
            return;
        }

    })

    function validarCorreo(email) {
        let regExp = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        return regExp.test(email);
    }
}