// Um cliente é aprovado para um empréstimo se ele tiver uma renda comprovada OU se for um cliente antigo e preferencial. No entanto, ele é reprovado automaticamente se ele tiver o nome negativado.

const readlineSync = require("readline-sync");

var rendaComprovada = readlineSync.question("O cliente tem renda comprovada? ") == "Sim" ? true : false

var clienteAntigo = readlineSync.question("O cliente é antigo? ") == "Sim" ? true : false

var clientePreferencial = readlineSync.question("O cliente é preferencial? ") == "Sim" ? true : false

var negativado = readlineSync.question("O cliente é negativado ?") == "Sim" ? true : false

if(negativado == true) {
    console.log("Empréstimo Negado")
}

else if( rendaComprovada == true || clienteAntigo == true && clientePreferencial == true ) {
    console.log("Empréstimo Concedido")
}
