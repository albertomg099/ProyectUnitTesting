# README.md - Documentación de Pruebas Unitarias con Jest

## Introducción
Este proyecto contiene funciones básicas escritas en JavaScript junto con pruebas unitarias utilizando Jest.
Las pruebas unitarias permiten verificar que una función produzca resultados correctos para diferentes entradas y ayudan a detectar errores durante el desarrollo.

---

## 1. Función: `calcularDescuento(precio, porcentaje)`

### Propósito de la función
Esta función calcula el precio final después de aplicar un porcentaje de descuento a un precio original. También valida que el porcentaje esté entre 0 y 100.

### ¿Qué validan las pruebas?
Las pruebas verifican:
* Cálculos correctos de descuentos comunes.
* Casos límite (0% y 100%).
* Manejo de porcentajes inválidos.

### Casos de prueba
| Entrada | Resultado esperado | Descripción |
| :--- | :--- | :--- |
| `calcularDescuento(1000, 20)` | `800` | Aplica descuento del 20% |
| `calcularDescuento(500, 10)` | `450` | Aplica descuento del 10% |
| `calcularDescuento(100, 0)` | `100` | Sin descuento |
| `calcularDescuento(1000, 120)` | `"Porcentaje inválido"` | Porcentaje mayor a 100 |
| `calcularDescuento(1000, -5)` | `"Porcentaje inválido"` | Porcentaje negativo |

### Resumen
La función permite obtener el precio final de un producto después de aplicar un descuento válido.

---

## 2. Función: `validarPassword(password)`

### Propósito de la función
Verifica si una contraseña cumple con los requisitos mínimos de seguridad:
* Tener al menos 8 caracteres.
* Contener al menos un número.

### ¿Qué validan las pruebas?
Las pruebas verifican:
* Contraseñas válidas.
* Contraseñas demasiado cortas.
* Contraseñas sin números.

### Casos de prueba
| Entrada | Resultado esperado | Descripción |
| :--- | :--- | :--- |
| `"abc12345"` | `true` | Cumple longitud y contiene números |
| `"abcdef"` | `false` | No tiene longitud suficiente ni números |
| `"12345678"` | `true` | Cumple longitud y son solo números |
| `"passwordLarga"` | `false` | Longitud correcta pero no incluye números |
| `""` | `false` | Cadena completamente vacía |

### Resumen
La función valida de forma booleana la seguridad de una clave de acceso basándose en la longitud y caracteres numéricos.

---

## 3. Función: `celsiusAFahrenheit(celsius)`

### Propósito de la función
Transforma un valor de temperatura en grados Celsius a su equivalente exacto en grados Fahrenheit utilizando la fórmula matemática estándar.

### ¿Qué validan las pruebas?
Las pruebas verifican:
* El punto de congelación exacto.
* Temperaturas de ambiente comunes.
* Valores bajo cero (negativos).

### Casos de prueba
| Entrada | Resultado esperado | Descripción |
| :--- | :--- | :--- |
| `0` | `32` | Punto de congelación del agua |
| `25` | `77` | Temperatura ambiente |
| `-10` | `14` | Temperatura bajo cero |

### Resumen
Permite la conversión matemática directa de escalas de temperatura sin importar si los valores de entrada son positivos, negativos o cero.

---

## 4. Función: `esMayorDeEdad(edad)`

### Propósito de la función
Determina mediante una evaluación lógica si una persona es considerada legalmente mayor de edad (18 años o más).

### ¿Qué validan las pruebas?
Las pruebas verifican:
* Edades adultas evidentes.
* El umbral o caso frontera exacto.
* Edades que corresponden a menores de edad.

### Casos de prueba
| Entrada | Resultado esperado | Descripción |
| :--- | :--- | :--- |
| `25` | `true` | Persona mayor de edad |
| `18` | `true` | Caso límite exacto de mayoría de edad |
| `16` | `false` | Persona menor de edad |
| `1` | `false` | Caso extremo de infante |

### Resumen
La función implementa un retorno directo implícito para agilizar la comprobación de restricciones de edad en la aplicación.

---

## 5. Función: `generarNombreCompleto(nombre, apellido)`

### Propósito de la función
Concatena de forma limpia un nombre y un apellido individuales en una sola cadena de texto estandarizada.

### ¿Qué validan las pruebas?
Las pruebas verifican:
* El espaciado intermedio correcto entre ambas cadenas.
* El control estricto de tipos para rechazar valores que no correspondan a letras.

### Casos de prueba
| Entrada | Resultado esperado | Descripción |
| :--- | :--- | :--- |
| `"Ana", "Martínez"` | `"Ana Martínez"` | Concatenación exitosa habitual |
| `"Luis", "Ramírez"` | `"Luis Ramírez"` | Concatenación correcta con otros nombres |
| `123, "Martínez"` | `"Por favor solo ingrese letras"` | Control de error cuando el nombre es número |
| `"Luis", true` | `"Por favor solo ingrese letras"` | Control de error cuando el apellido es booleano |

### Resumen
Garantiza la correcta presentación de los datos de usuario asegurando que los parámetros ingresados mantengan un formato puramente textual.

---

## Problemas Encontrados y Soluciones Aplicadas

* **Conflicto de Entornos (Node vs Jest):** Inicialmente se importaba de forma explícita el módulo nativo de Node.js (`node:test`), desatando fallos de entorno. Se corrigió eliminando dicha importación, delegando la ejecución directamente a las variables globales de Jest.
* **Falsy del número cero (`0`):** Al evaluar la temperatura, un bloque condicional interpretó el valor `0` como una expresión falsa. Se eliminó la condicional innecesaria para permitir operaciones aritméticas directas sobre el parámetro.
* **Falta de Exportación (`module.exports`):** Jest lanzaba errores de tipo `ReferenceError` porque las funciones no salían de su entorno original. Se solventó implementando la cláusula de exportación de objetos en el archivo base.

---
Este proyecto fue desarrollado siguiendo las mejores prácticas de pruebas unitarias locales y está listo para ser desplegado en entornos de integración continua.