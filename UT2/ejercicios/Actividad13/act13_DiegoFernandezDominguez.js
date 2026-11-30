
"use strict";
{
    const provincias = {
        Alicante: ["Alicante Capital","Elche","Orihuela"],
        Castellón: ["Castellón Capital","Oropesa","Vinaroz"],
        Valencia: ["Valencia Capital","Torrent","Mislata"]
    };

    let formulario = document.querySelector("#idForm");
    let select1 = document.querySelector("#idSelect1");
    let select2 = document.querySelector("#idSelect2");

    let optionDefault = document.createElement("option");
    optionDefault.innerHTML = "Select no seleccionado";
    optionDefault.value = "";
    select1.append(optionDefault);

    let optionDefault2 = document.createElement("option");
    optionDefault2.innerHTML = "Select no seleccionado";
    optionDefault2.value = "";
    select2.append(optionDefault2);

    for(let provincia in provincias) {
        let option = document.createElement("option");
        option.innerHTML = provincia;
        option.value = provincia;
        select1.append(option);
    }

    select1.addEventListener("change", (e) => {
        let provinciaSeleccionada = e.target.value;

        select2.innerHTML = "";

        let optionDefault2 = document.createElement("option");
        optionDefault2.innerHTML = "Select no seleccionado";
        optionDefault2.value = "";
        select2.append(optionDefault2);

        let localidades = provincias[provinciaSeleccionada];

        if(provinciaSeleccionada !== "") {
            console.log(localidades);
            rellenarSelect2(localidades);
        }
    });

    formulario.addEventListener("submit", function(e) {
        e.preventDefault();

        if(select1.value === "" || select2.value === "") {
            alert("Debes seleccionar una provincia y una localidad");
        } else {
            alert("Provincia: " + select1.value +
                "\nLocalidad: " + select2.value);
        }
    });

    const rellenarSelect2 = (localidades) => {
        for(let localidad of localidades) {
            let option = document.createElement("option");
            option.innerHTML = localidad;
            console.log(localidad);
            option.value = localidad;
            select2.append(option);
        }
    };
}
