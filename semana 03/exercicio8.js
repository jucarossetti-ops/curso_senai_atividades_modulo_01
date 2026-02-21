/* Objetivo: Crie um algoritmo que solicite as notas do Enem em Linguagens, 
Matemática, Ciências Humanas, Ciências da Natureza e Redação. Depois de somar as notas, determine quais 
cursos o candidato poderá cursar com base na nota de corte.*/

const readlineSync = require('readline-sync');

var nota_linguagem = readlineSync.questionFloat("Qua a sua nota em Linguagens?")

var nota_matematica = readlineSync.questionFloat("Qua a sua nota em Matemática?")

var nota_ciências_humanas = readlineSync.questionFloat("Qua a sua nota em Ciências Humanas?")

var nota_ciências_da_natureza = readlineSync.questionFloat("Qua a sua nota em Ciências da Natureza? ")

var nota_redacao = readlineSync.questionFloat("Qua a sua nota em Redação ")

var media = (nota_linguagem + nota_ciências_humanas + nota_redacao + nota_ciências_da_natureza + nota_matematica) / 5;

if(media >= 870,62) {
    console.log("A sua nota passou para Odontologia")
}
if(media >= 873.47) {
    console.log("A sua nota passou em Direito ")
}

if(media >= 918.34) {
    console.log("A sua nota passou em Medicina")
}

if(media >= 625.85) {
    console.log("A sua nota passou em Quimica")
}

if(media >= 652.25) {
    console.log("A sua nota passou em Pedagogia")
}