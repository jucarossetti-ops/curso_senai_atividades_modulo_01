const { calcularImpostodeRenda } = require("./imposto_renda");
const { calcularInss } = require("./inss");

function calcularSalarioLiquido(salario) {
  var valor_INSS = calcularInss(salario);
  var valor_IRRF = calcularImpostodeRenda(salario);
  var salario_liquido = salario - valor_INSS - valor_IRRF;
  return salario_liquido;
}

module.exports = { calcularSalarioLiquido };
