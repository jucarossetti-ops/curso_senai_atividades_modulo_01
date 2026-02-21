const readline = require("readline-sync");
const { calcularInss } = require("./inss");
const { calcularImpostodeRenda } = require("./imposto_renda");

function calcularSalarioFerias(salario) {
  var salario_com_ferias = salario + salario * 0.33;
  var desconto_inss = calcularInss(salario_com_ferias);
  var desconto_irrf = calcularImpostodeRenda(salario_com_ferias);
  var salario_de_ferias = salario_com_ferias - desconto_inss - desconto_irrf;
  return salario_de_ferias;
}

module.exports = { calcularSalarioFerias };
