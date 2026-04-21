let alumnos = [];

let nombres = [
    "Albarracin","Amado","Andrada","Banegas","Bascary","Bravo",
    "Calderon","Carrizo","Chazarreta","Diarte","Diaz","Diez",
    "Avellneda","Briseño","Cordoba","Geronimo"
];

for (let i = 0; i < nombres.length; i++) {
    let nota = parseFloat(prompt("ingrese nota alumno " + nombres[i]));
    let faltas = parseInt (prompt("ingrese las inasitencias de: " + nombres[i]));

    alumnos.push({
        nombres: nombres [i],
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