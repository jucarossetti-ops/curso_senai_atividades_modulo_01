const readlineSync = require("readline-sync");

function calcularCaloriasCompleta(
  quantidade_pao,
  quantidade_carne,
  quantidade_queijo_cheder
) {
  var calorias_final = 0;
  calorias_final = calorias_final + quantidade_pao * 100;
  calorias_final = calorias_final + quantidade_carne * 50;
  calorias_final = calorias_final + quantidade_queijo_cheder * 50;
  return calorias_final;
}

var quantidade_pao = readlineSync.questionInt(
  "Digite a quantidade de pão que deseja "
);

//{defaultInput: 2,}

var quantidade_carne = readlineSync.questionInt(
  "Digite a quantidade de carne que deseja "
);

var quantidade_queijo_cheder = readlineSync.questionInt(
  "Digite a quantidade de queijo cheder que deseja "
);

var quantidade_baicon = readlineSync.questionInt(
  "Digite a quantidade de baicon que deseja "
);

var quantidade_alface = readlineSync.questionInt(
  "Digite a quantidade de alface que deseja "
);

var quantidade_cebola = readlineSync.questionInt(
  "Digite a quantidade de cebora que deseja "
);

calcularCaloriasCompleta(
  quantidade_pao,
  quantidade_carne,
  quantidade_queijo_cheder
);

console.log;
