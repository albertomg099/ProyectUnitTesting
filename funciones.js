// EJERCICIO 1

function calcularDescuento(precio, porcentaje) {
    if (porcentaje >= 0 && porcentaje <= 100) {
        const descuento = (precio * porcentaje) / 100;
        return precio - descuento;
    } else {
        console.log("Porcentaje invalido");
        return precio;
    }
}

calcularDescuento(1000, 20); // 800
calcularDescuento(500, 10); // 450
calcularDescuento(300, 120); // "Porcentaje inválido"

module.exports.calcularDescuento = calcularDescuento;

// EJERCICIO 2

function validarPassword(password) {
    const expresionRegula = /^(?=.*\d).{8,}$/;
    if (expresionRegula.test(password)) {
        return true;
    } else {
        return false;
    }
}

validarPassword("abc12345"); // true
validarPassword("abcdef"); // false
validarPassword("12345678"); // true

module.exports.validarPassword = validarPassword;

// EJERCICIO 3
function celsiusAFahrenheit(celsius) {
    if (typeof celsius !== "number") {
        return "Por favor ingresa un número válido";
    }
    return (celsius * 9 / 5) + 32;
}

console.log(celsiusAFahrenheit(0));   // Imprime: 32 
console.log(celsiusAFahrenheit(20));  // Imprime: 68
console.log(celsiusAFahrenheit(100)); // Imprime: 212

module.exports.celsiusAFahrenheit = celsiusAFahrenheit;

// EJERCICIO 4

function esMayorDeEdad(edad) {
    if (edad >= 18) {
        return true
    } else {
        return false
    }
}

esMayorDeEdad(18); // true
esMayorDeEdad(25); // true
esMayorDeEdad(16); // false

module.exports.esMayorDeEdad = esMayorDeEdad;

// EJERCICIO 5
function generarNombreCompleto(nombre, apellido){
    if(typeof nombre !== "string" || typeof apellido !== "string"){
        return "Por favor solo ingrese solo letras."
    }
    return (`${nombre} ${apellido}`)
}

generarNombreCompleto("Ana", "Martínez");
// "Ana Martínez"

generarNombreCompleto("Luis", "Ramírez");
// "Luis Ramírez"

generarNombreCompleto(10, "Messi");
// "Por favor solo ingrese solo letras."

module.exports.generarNombreCompleto = generarNombreCompleto;
