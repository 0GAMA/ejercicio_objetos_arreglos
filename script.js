// let nombre = prompt("Ingrese un nombre: ")
// let persona = {
//     nombre: nombre,
//     edad: 34,
//     profesion: "Desarrollador",
//     salario: 1400000,
//     trabajar: function () {
//         console.log("Estoy trabajando...")
//     },
//     pasatiempos: ["Escuchar musica", "Comprar Zapatos", "Viajar cada mes"],
//     tieneEmpleo: true,
//     ubicacion: {
//         latitud: 132423423452345,
//         longitud: 3412341234123412,
//         direccion: {
//             pais: "Colombia",
//             descripcion: {
//                 calle: 10,
//                 carrera: 10
//             }
//         }
//     }
// }
// console.log(persona)
// console.log(persona.ubicacion.direccion.pais)
// console.log(persona.pasatiempos[2])
// persona.trabajar()

// function validarMayoriaEdad() {
//     if (persona.edad >= 18) {
//         console.log("La persona es mayor de edad");
//     }
// }
// validarMayoriaEdad()


let marca = prompt("Ingrese la marca del celular...")
let memoria = prompt("Ingrese el almacenamiento...")
let camara = prompt("Ingrese la resolución de la camara principal...")


let celular = {
    marca: marca,
    memoria: memoria,
    camara: camara
}

console.log(celular)