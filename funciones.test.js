const funciones = require("./funciones.js"); // Importamos las funciones.

// EJERCICIO 1
test("El 20% de descuento de $400 es $320", () => {
    expect(funciones.calcularDescuento(400, 20)).toBe(320);
});

test("El 12% de descuento de $100 es $88", () => {
    expect(funciones.calcularDescuento(100, 12)).toBe(88);
});

// EJERCICIO 2
describe("Pruebas para la función validarPassword", () => {

    test("Debe retornar true para una contraseña válida (8 caracteres y números)", () => {
        expect(funciones.validarPassword("abc12345")).toBe(true);
    });

    test("Debe retornar false si tiene 8 o más caracteres pero no contiene números", () => {
        expect(funciones.validarPassword("passwordSoloLetras")).toBe(false);
    });

    test("Debe retornar false si contiene números pero tiene menos de 8 caracteres", () => {
        expect(funciones.validarPassword("abc12")).toBe(false);
    });

    test("Debe retornar false si el string está completamente vacío", () => {
        expect(funciones.validarPassword("")).toBe(false);
    });

    test("Debe retornar true con una contraseña larga que combine letras, números y símbolos", () => {
        expect(funciones.validarPassword("Secure$2026")).toBe(true);
    });
});
// EJERCICIO 3

test("0 grados Celsius equivalen a 32 Fahrenheit", () => {
    expect(funciones.celsiusAFahrenheit(0)).toBe(32);
});

test("100 grados Celsius equivalen a 212 Fahrenheit", () => {
    expect(funciones.celsiusAFahrenheit(100)).toBe(212);
});

// EJERCICIO 4

describe("Pruebas para la función esMayorDeEdad", () => {

    test("Debe retornar true si la edad es mayor a 18", () => {
        expect(funciones.esMayorDeEdad(25)).toBe(true);
    });

    test("Debe retornar true si la edad es exactamente 18 años", () => {
        expect(funciones.esMayorDeEdad(18)).toBe(true);
    });

    test("Debe retornar false si la edad es menor a 18", () => {
        expect(funciones.esMayorDeEdad(16)).toBe(false);
    });

    test("Debe retornar false para edades extremas como un bebé", () => {
        expect(funciones.esMayorDeEdad(1)).toBe(false);
    });
});

// EJERCICIO 5

describe("Pruebas para la función generarNombreCompleto", () => {

    test("Debe retornar el nombre completo separado por un espacio", () => {
        expect(funciones.generarNombreCompleto("Ana", "Martínez")).toBe("Ana Martínez");
    });

    test("Debe retornar el nombre completo correctamente con otros nombres", () => {
        expect(funciones.generarNombreCompleto("Luis", "Ramírez")).toBe("Luis Ramírez");
    });

    test("Debe retornar un mensaje de error si el nombre es un número", () => {
        expect(funciones.generarNombreCompleto(123, "Martínez")).toBe("Por favor solo ingrese letras");
    });

    test("Debe retornar un mensaje de error si el apellido es un booleano", () => {
        expect(funciones.generarNombreCompleto("Luis", true)).toBe("Por favor solo ingrese letras");
    });
});

