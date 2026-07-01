let ventas = [120000, 95000, 150000, 80000, 200000]
let sumaTotal = 0;

for (let i = 0; i < ventas.length; i++) {
    sumaTotal += ventas[i];
}

let promedio = sumaTotal / ventas.length;

console.log("Cantidad de ventas: " + ventas.length)
console.log("Precio de cada venta: " + ventas)
console.log("Suma de todas las ventas " + sumaTotal)
console.log("Promedio de todas las ventas " + promedio)