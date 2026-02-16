let opcion
let salir = false;
alert("¡Bienvenido a la calulo de operaciones matemáticas!");
do {

opcion = prompt("Puedes realizar las siguientes operaciones: \n 1.Area de un Triangulo \n 2.Area de un Rectangulo \n 3.Perimetro de un Rectacgulo \n 4.Evaluación de la expresión cuadrática \n 5.informacion \n¿Qué operación deseas realizar? (1,2,3,4,5)");

if (opcion == 1) {
    let base = parseFloat(prompt("Ingresa la base del triángulo:"));
    let altura = parseFloat(prompt("Ingresa la altura del triángulo:"));
    let areaTriangulo = (base * altura) / 2;
    alert("El área del triángulo es: " + areaTriangulo);
    console.log("El área del triángulo es: " + areaTriangulo);
} else if (opcion == 2) {
    let largo = parseFloat(prompt("Ingresa el largo del rectángulo:"));
    let ancho = parseFloat(prompt("Ingresa el ancho del rectángulo:"));
    let areaRectangulo = largo * ancho;
    alert("El área del rectángulo es: " + areaRectangulo);
    console.log("El área del rectángulo es: " + areaRectangulo);
} else if (opcion == 3) {
    let largo = parseFloat(prompt("Ingresa el largo del rectángulo:"));
    let ancho = parseFloat(prompt("Ingresa el ancho del rectángulo:"));
    let perimetroRectangulo = 2 * (largo + ancho);
    alert("El perímetro del rectángulo es: " + perimetroRectangulo);
    console.log("El perímetro del rectángulo es: " + perimetroRectangulo);
} else if (opcion == 4) {
    
    let x = parseFloat(prompt("Ingresa el valor de x para evaluar la expresión cuadrática:"));
    let resultado = Math.pow(x, 2) + 10 * x + 9;
   alert("El resultado de evaluar la expresión cuadrática es: " + resultado);
   console.log("El resultado de evaluar la expresión cuadrática es: " + resultado);
}else if (opcion == 5) {
    alert("alumno: Rafael Real Vasquez \n ing. Sitemas Computacionales \n semestre 8");
}

let mnsj = "¿Deseas realizar otra operación? (si/no)";
let respuesta = prompt(mnsj).toLowerCase();
if (respuesta === "no") {
    salir = true;
}

} while (salir == false);

console.log("Rafael Real Vasquez");
