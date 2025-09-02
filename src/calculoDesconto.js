function calcularDesconto (valorCompra, desconto) {
    const valorFinalCompra = valorCompra - (valorCompra * desconto / 100);
    return valorFinalCompra;
}

module.exports = {
    calcularDesconto
}