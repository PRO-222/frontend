lista = new Array("images/producto1.jpg", "images/producto2.jpg", "images/producto3.jpg");
indice = 0;
galeria = document.getElementById('galeria');

function cambiarImagen(event){
    if(event.target.id == "btn-siguiente"){
        x = 1;
    }else{
        x = -1
    }
    indice = indice + x;

    if (indice >=lista.length){
    indice = 0;
}else if(indice < 0){
    indice = lista.length - 1;
}
    galeria.src = lista[indice];
    //alert("Cambiando...");
}

botonAnterior= document.getElementById('btn-anterior');
botonAnterior.addEventListener('click', cambiarImagen);

botonAnterior= document.getElementById('btn-siguiente');
botonAnterior.addEventListener('click', cambiarImagen);