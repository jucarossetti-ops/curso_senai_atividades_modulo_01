const readlineSync = require('readline-sync');

console.log(">>>>>>>> CALCULADORA DA JUJU <<<<<<<<<")

var entrada = readlineSync.questionFloat("Valor da entrada: ")

var saida = readlineSync.questionFloat("Valor da saida: ")

console.log("Operações: ")

console.log("+ para soma")

console.log("- para subtração")

console.log("* para multiplicação")

console.log("/ para divisão")

var operação = readlineSync.question("Digite a operação:")

// Usamos == pois é a simbologia que representa os valores serem exatamente iguais

if(operação == "+") {
    console.log(entrada + saida)
}

if(operação == "-") {
    console.log(entrada - saida)
}

if(operação == "*") {
    console.log(entrada * saida)
}

if(operação == "/") {
    console.log(entrada / saida)
}
