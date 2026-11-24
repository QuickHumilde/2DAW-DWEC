"use strict"
{
    /* Realiza un programa que al hacer doble click en la pantalla del navegador, cambie el fondo a un color aleatorio. */

    window.addEventListener("dblclick", (evento) => {
        document.body.style.backgroundColor = `rgb(${generarNumeroAleatorio()}, ${generarNumeroAleatorio()}, ${generarNumeroAleatorio()})`;
    });

    const generarNumeroAleatorio = () => {
        return Math.ceil(1+Math.random()*(255-1));
    }
}