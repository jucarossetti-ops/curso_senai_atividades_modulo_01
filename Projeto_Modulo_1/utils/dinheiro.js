function formatarDinheiro(valor) {
  var resultado = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(valor);
  return resultado;
}

module.exports = { formatarDinheiro };
