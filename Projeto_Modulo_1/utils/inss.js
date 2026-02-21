function calcularInss(salario) {
  if (salario <= 1518) {
    var aliquota_1_Faixa = salario * 0.075;
    var resultado_desconto_1_Faixa = aliquota_1_Faixa - 0.0;
    return resultado_desconto_1_Faixa;
  } else if (salario >= 1518.01 && salario <= 2793.88) {
    var aliquota_2_Faixa = salario * 0.09;
    var resultado_desconto_2_Faixa = aliquota_2_Faixa - 22.77;
    return resultado_desconto_2_Faixa;
  } else if (salario >= 2793.89 && salario <= 4190.83) {
    var aliquota_3_Faixa = salario * 0.12;
    var resultado_desconto_3_Faixa = aliquota_3_Faixa - 106.59;
    return resultado_desconto_3_Faixa;
  } else if (salario >= 4190.84 && salario <= 8157.41) {
    var aliquota_4_Faixa = salario * 0.14;
    var resultado_desconto_4_Faixa = aliquota_4_Faixa - 190.4;
    return resultado_desconto_4_Faixa;
  } else {
    return 951.62;
  }
}

module.exports = { calcularInss };
