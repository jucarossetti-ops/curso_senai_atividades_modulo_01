const readlineSync = require('readline-sync')

// Question float é quando você quer que o usuário digite um número com vírgula

function CalcularIMC(peso, altura) {
    var IMC = peso / (altura * altura)
    return IMC
}

var peso = readlineSync.questionFloat("Qual é o seu peso? ")
var altura = readlineSync.questionFloat("Qual é a sua altura? ")

// Chama a função e guarda o resultado
var resultadoIMC = CalcularIMC(peso, altura)

// Exibe o IMC calculado
console.log("Seu IMC é " + resultadoIMC.toFixed(2))









// Tofixed é para colocar somente dois digitos depois da virgula, mas não muda o valor em memória.