"use strict"
{
    let numeroBotones = document.querySelector("#nButtons");
    let listaCrearBotones = document.getElementsByClassName("createButtons");
    let listaReiniciarBotones = document.getElementsByClassName("reset");

    let myButton
    for (const elem of listaCrearBotones) {
        myButton = elem;
    }
    
    let botonCrear = myButton;

    for (const elem of listaReiniciarBotones) {
        myButton = elem;
    }

    let botonReiniciar = myButton;

    botonCrear.addEventListener("click", function(e){
        let num = numeroBotones.value;
        if (num>0){
        for (let i = 0; i < num; i++) {
            let arrayRGB = [];
            arrayRGB[0] =  generarNumeroAleatorio();
            arrayRGB[1] =  generarNumeroAleatorio();
            arrayRGB[2] =  generarNumeroAleatorio();
            let boton = document.createElement("button"); 
            boton.innerHTML = `rgb(${arrayRGB[0]}, ${arrayRGB[1]}, ${arrayRGB[2]})`
            boton.style.backgroundColor = `rgb(${arrayRGB[0]}, ${arrayRGB[1]}, ${arrayRGB[2]})`
    
            boton.setAttribute("name", "nColorButton");
    
            boton.addEventListener("click", function(element) {
                document.body.style.backgroundColor = `rgb(${arrayRGB[0]}, ${arrayRGB[1]}, ${arrayRGB[2]})`;
            })
    
            this.insertAdjacentElement("afterend",boton); 
        }}
    })
    botonReiniciar.addEventListener("click", function(e) {
        let listaBotonesColor = document.getElementsByName("nColorButton");
        console.log(listaBotonesColor.length)
        for (let i = listaBotonesColor.length-1; i >= 0; i--) {
            console.log(listaBotonesColor)
            console.log(listaBotonesColor[i]);
            listaBotonesColor[i].remove();
        }
    
        document.body.style.backgroundColor = `rgb(${generarNumeroAleatorio()}, ${generarNumeroAleatorio()}, ${generarNumeroAleatorio()})`;
    })

    const generarNumeroAleatorio = () => {
        return Math.ceil(1+Math.random()*(255-1));
    }

}