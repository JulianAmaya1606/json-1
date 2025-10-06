const boton = document.getElementById("boton");

boton.addEventListener("click",()=>{
    fetch("perfil.json")
    //cuando el archivo llega, lo convertimos a un objeto de JavaScript 
.then (response => response.json())

//cuando os datos estan listos , ejecutmaos el sigiente bloque
.then (data => {
    console.log("llegaron los datos con exito mi pez")
    //mostramos la informcaion de json en consola
    console.log("nombre:", data.nombre)
    console.log("edad:", data.edad)
    console.log("profesion:", data.profesion)


    //ppodemos incluso usarlo para momstrar un mensaje personalizado
    console.log(`hola  ${data.nombre},   bienvenido al sistema`)   

})

//si ago sale mal (por ejemplo no eexiste el archivo json), mostramos el error
.catch (error => {
    console.log("hubo un error mi pez", error)
});
});

