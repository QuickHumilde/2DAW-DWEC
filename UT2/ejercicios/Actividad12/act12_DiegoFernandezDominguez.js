
"use strict";

{
    let formulario = document.createElement("form");
    formulario.className = "cForm";
    formulario.method = "post";
    formulario.action = "https://formsubmit.co/dferdom269@g.educaand.es";
    formulario.id = "idForm";

    let label1 = document.createElement("label");
    label1.textContent = "Texto 1: ";
    label1.htmlFor = "idTexto1";

    let input1 = document.createElement("input");
    input1.id = "idTexto1";
    input1.name = "nTexto1";

    let salto1 = document.createElement("br");
    let salto2 = document.createElement("br");

    let label2 = document.createElement("label");
    label2.textContent = "Texto 2: ";
    label2.htmlFor = "idTexto2";

    let input2 = document.createElement("input");
    input2.id = "idTexto2";
    input2.name = "nTexto2";

    let salto3 = document.createElement("br");
    let salto4 = document.createElement("br");

    let boton = document.createElement("button");
    boton.type = "submit";
    boton.id = "btnEnviar";
    boton.value = "Clic para enviar";
    boton.textContent = "Enviar";

    formulario.appendChild(label1);
    formulario.appendChild(input1);
    formulario.appendChild(salto1);
    formulario.appendChild(salto2);

    formulario.appendChild(label2);
    formulario.appendChild(input2);
    formulario.appendChild(salto3);
    formulario.appendChild(salto4);

    formulario.appendChild(boton);

    document.body.appendChild(formulario);

    formulario.addEventListener("submit", function(e) {
        e.preventDefault();

        let texto1 = document.querySelector("#idTexto1").value;
        let texto2 = document.querySelector("#idTexto2").value;

        texto1 = texto1.toLowerCase();
        let letrasT1 = texto1.split("");
        letrasT1.sort();

        texto2 = texto2.toLowerCase();
        let letrasT2 = texto2.split("");
        letrasT2.sort();

        if (letrasT1.join("") === letrasT2.join("")) {
            alert("Son un anagrama");
        } else {
            alert("No son un anagrama");
        }
    });
}
