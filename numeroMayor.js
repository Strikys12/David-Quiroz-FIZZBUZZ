let ventas = [120000, 95000, 150000, 80000, 200000]
let numeroMayor = ventas[0];

for (let i = 0; i < ventas.length; i++) {
    if (ventas[i] > numeroMayor) {
        numeroMayor = ventas[i];
    }
}

console.log("El número mayor es " + numeroMayor)