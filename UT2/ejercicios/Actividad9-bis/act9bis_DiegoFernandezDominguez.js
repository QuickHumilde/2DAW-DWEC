
"use strict"
{
    let cajaRoja = document.querySelector(".cajaRoja");
    let cajaAzul = document.querySelector(".cajaAzul");
    let cajaVerde = document.querySelector(".cajaVerde");
    let titulo = document.querySelector(".titulo");

    let cajaArrastrada = null;

    cajaRoja.addEventListener("dragstart", function(evento){
        cajaArrastrada = evento.target;
    });

    cajaAzul.addEventListener("dragstart", function(evento){
        cajaArrastrada = evento.target;
    });

    cajaAzul.addEventListener("dragover", (evento) => {
        evento.preventDefault();
        evento.stopPropagation();
    });

    cajaAzul.addEventListener("drop", (evento) => {
        evento.preventDefault();
        evento.stopPropagation();

        if(cajaArrastrada === cajaRoja){
            cajaAzul.append(cajaRoja);
        }
    });

    cajaVerde.addEventListener("dragover", (evento) => {
        evento.preventDefault();
        evento.stopPropagation();
    });

    cajaVerde.addEventListener("drop", (evento) => {
        evento.preventDefault();
        evento.stopPropagation();

        if(cajaArrastrada === cajaAzul){
            cajaVerde.append(cajaAzul);
        }
    });

    window.addEventListener("dragover", (evento) => {
        evento.preventDefault();
    });

    window.addEventListener("drop", (evento) => {
        evento.preventDefault();

        if(cajaAzul.contains(evento.target) || cajaVerde.contains(evento.target)){
            cajaArrastrada = null;
            return;
        }

        if(cajaArrastrada === cajaAzul){
            titulo.insertAdjacentElement("afterend", cajaAzul);

        } else if(cajaArrastrada === cajaRoja){
            titulo.insertAdjacentElement("afterend", cajaRoja);
        }

        cajaArrastrada = null;
    });
}
