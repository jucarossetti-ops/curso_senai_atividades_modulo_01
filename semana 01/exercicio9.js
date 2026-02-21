// Objetivo: Crie um função que receba 4 notas e retorne se o aluno passou ou não de ano. O aluno é aprovado se a média é maior ou igual 6.

function MediaFinal(){

const readlineSync = require('readline-sync');

var nota_01 = readlineSync.questionFloat("Digite a nota 01: ")

var nota_02 = readlineSync.questionFloat("Digite a nota 02: ")

var nota_03 = readlineSync.questionFloat("Digite a nota 03: ")

var nota_04 = readlineSync.questionFloat("Digite a nota 04: ")

var media = (nota_01 + nota_02 + nota_03 + nota_04) / 4

if(media >=6) {
    console.log("Aprovado com média " + media)
}

else {
    console.log("Reprovado com média " + media)
}
}

MediaFinal()
MediaFinal()

