let pedido = 1;

while (pedido < 21) {
    if (pedido % 2 === 0) {
        console.log("El pedido # " + pedido + " Será atendido por la Persona A")
    }
    else {
        console.log("El pedido # " + pedido + " Será atendido por la Persona B")
    }
    pedido++;
}