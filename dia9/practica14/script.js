

function fechaActualizacion(){
    date = new Date();
    dia = date.getDate();
    mes = date.getMonth() + 1;
    anio = date.getFullYear();
    let horas = date.getHours();
    let minutos = date.getMinutes();
    let segundos = date.getSeconds();

    return dia + " / " + mes + " / " + anio +
           " " + horas + ":" + minutos + ":" + segundos;

}

fecha = document.getElementById("fecha");
fecha.innerHTML += fechaActualizacion();

 