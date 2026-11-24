"use strict"
{
    const generarNumeroAleatorio = () => {
        return Math.floor(Math.random() * (200 - 100 + 1)) + 100;
    }

    const marcarTodos = () => {
        todosCheckboxes.forEach(elemento =>{
            elemento.checked = true;
        })
    }

    const desmarcarTodos = () => {
        todosCheckboxes.forEach(elemento =>{
            elemento.checked = false;
        })
    }

    const señalarPares = () => {
        todosCheckboxes.forEach(elemento =>{
            if(elemento.value %2 ==0) {
                elemento.setAttribute("class", "grandecillo")
            }
        })
    }

    const normalizarPares = () => {
        todosCheckboxes.forEach(elemento =>{
            if(elemento.value %2 ==0) {
                elemento.setAttribute("class", "normal")
            }
        })
    }

    let botonMarcarTodos = document.createElement("button");
    botonMarcarTodos.innerHTML="Marcar todos los checkbox";
    botonMarcarTodos.setAttribute("class", "boton-chulako")
    botonMarcarTodos.addEventListener("click", function(e) {
        marcarTodos();
    })

    let botonDesmarcarTodos = document.createElement("button");
    botonDesmarcarTodos.innerHTML="Desmarcar todos los checkbox";
    botonDesmarcarTodos.setAttribute("class", "boton-chulako")
    botonDesmarcarTodos.addEventListener("click", function(e) {
        desmarcarTodos();
    })

    let botonSenyalarPares = document.createElement("button");
    botonSenyalarPares.innerHTML="Marcar pares";
    botonSenyalarPares.setAttribute("class", "boton-chulako")
    botonSenyalarPares.addEventListener("click", function(e) {
        señalarPares();
    })

    
    let botonNormalizarPares = document.createElement("button");
    botonNormalizarPares.innerHTML="Normalizar pares";
    botonNormalizarPares.setAttribute("class", "boton-chulako")
    botonNormalizarPares.addEventListener("click", function(e) {
        normalizarPares();
    })

    const numChecks = 100;
    let formulario = document.querySelector("#idForm1");

    formulario.insertAdjacentElement("beforebegin",botonMarcarTodos);
    formulario.insertAdjacentElement("beforebegin",botonDesmarcarTodos);
    formulario.insertAdjacentElement("beforebegin",botonSenyalarPares);
    formulario.insertAdjacentElement("beforebegin",botonNormalizarPares);

    for (let i = numChecks; i > 0; i--) {
        let label = document.createElement("label");
        label.setAttribute("for", `idCheck${i}`);
        label.innerHTML=i;

        let checkbox = document.createElement("input");
        checkbox.setAttribute("type","checkbox");
        checkbox.setAttribute("name","numerines");
        checkbox.setAttribute("class","normal");
        checkbox.setAttribute("id", `idCheck${i}`);
        checkbox.setAttribute("value", generarNumeroAleatorio());

        formulario.insertAdjacentElement("afterbegin", checkbox);
        checkbox.insertAdjacentElement("beforebegin",label);

        let myBrBucle = document.createElement("br");
        checkbox.insertAdjacentElement("afterend", myBrBucle);
        
        checkbox.addEventListener("change", function(e) {
            if(checkbox.checked) {
                console.log(`check${checkbox.value} marcado`)
            } else {
                console.log(`check${checkbox.value} desmarcado`)
            }    
        })
    }

    let todosCheckboxes = document.getElementsByName("numerines");
}