let alumnos = [];

let nombres = [
    "Albarracin","Amado","Andrada","Banegas","Bascary","Bravo",
    "Calderon","Carrizo","Chazarreta","Diarte","Diaz","Diez",
    "Avellneda","Briseño","Cordoba","Geronimo"
];

let nombres2 = [
    "Soria", "Serrano","santillan","lopez","lazarte","luna",
    "cordero","Rodriguez","Villareal"
];

const nombresUnidos = [...nombres, ...nombres2];


for (let i = 0; i < nombresUnidos.length; i++) {
    let nota = parseFloat(prompt("ingrese nota alumno " + nombresUnidos[i]));
    let faltas = parseInt (prompt("ingrese las inasitencias de: " + nombresUnidos[i]));

    alumnos.push({
        nombres: nombresUnidos [i],
        nota: nota,
        faltas: faltas

    });
}


let suma = 0;

for (let i = 0; i < alumnos.length; i++) {
    suma += alumnos [i].nota;
}

let promedio = suma / alumnos.length; {
console.log("Promedio general: " + promedio);
    
}

for (let i = 0; i < alumnos.length; i ++){let alumno= alumnos[i];
    let condicionNota= alumno.nota >= 7 ? "Aprueba": "Desaprueba";
    let condicionFaltas= alumno.faltas >5?
    "Libre": "Regular";
    console.log (
        alumno.nombres +
        "   nota:" + alumno.nota+
        "   faltas:"+ alumno.faltas+
        "   " + condicionNota+ 
        "   " + condicionFaltas

    )
}


let aprobados = alumnos.filter(alumno => alumno.nota >= 7);

console.log("---- APROBADOS ----");
aprobados.forEach(alumno => {
    console.log(alumno.nombres + " - Nota: " + alumno.nota);
});