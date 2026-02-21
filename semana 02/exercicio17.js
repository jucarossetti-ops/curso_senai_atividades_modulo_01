const readlineSync = require('readline-sync');

console.log(">>>>>> Sistema de Geometria da Juju <<<<<<<")

var tamanho_da_primeira_reta = readlineSync.questionFloat("Qual o tamanho da primeira reta? ")

var tamanho_da_segunda_reta = readlineSync.questionFloat("Qual o tamanho da segunda reta? ")

var tamanho_da_terceira_reta=readlineSync.questionFloat("Qual é o tamanho da terceira reta? ")

// Verificar regra da existência

if(tamanho_da_primeira_reta == tamanho_da_segunda_reta && tamanho_da_segunda_reta == tamanho_da_terceira_reta) {
    console.log( "Triangulo Equilatero")
}

else if (tamanho_da_primeira_reta != tamanho_da_segunda_reta && tamanho_da_segunda_reta != tamanho_da_terceira_reta) {
    console.log( "Triangulo Escaleno")
}

else if (tamanho_da_primeira_reta == tamanho_da_segunda_reta || tamanho_da_segunda_reta == tamanho_da_terceira_reta || tamanho_da_terceira_reta == tamanho_da_primeira_reta) {
    console.log("Triangulo Isoceles")
}