function calcularImpostodeRenda(salario) {
  if (salario <= 2428.8) {
    console.log(" O colaborador é isento de Imposto de Renda");
  } else if (salario >= 2428.81 && salario <= 2826.65) {
    var aliquota_IRRF_Faixa_2 = salario * 0.075;
    var resultado_desconto_IRRF_Faixa_2 = aliquota_IRRF_Faixa_2 - 182.16;
    return resultado_desconto_IRRF_Faixa_2;
  } else if (salario >= 2826.66 && salario <= 3751.05) {
    var aliquota_IRRF_Faixa_3 = salario * 0.15;
    var resultado_desconto_IRRF_Faixa_3 = aliquota_IRRF_Faixa_3 - 394.16;
    return resultado_desconto_IRRF_Faixa_3;
  } else if (salario >= 3751.06 && salario <= 4664.68) {
    var aliquota_IRRF_Faixa_4 = salario * 0.225;
    var resultado_desconto_IRRF_Faixa_4 = aliquota_IRRF_Faixa_4 - 675.49;
    return resultado_desconto_IRRF_Faixa_4;
  } else {
    var aliquota_IRRF_Faixa_5 = salario * 0.275;
    var resultado_desconto_IRRF_Faixa_5 = aliquota_IRRF_Faixa_5 - 908.73;
    return resultado_desconto_IRRF_Faixa_5;
  }
}

module.exports = { calcularImpostodeRenda };
