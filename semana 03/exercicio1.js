
const readlineSync = require('readline-sync');

var quantidade_de_atendimentos = readlineSync.questionFloat("Quantos atendimentos serão realizados? ")

var contador = 1 

for(contador = contador; contador <= quantidade_de_atendimentos  ; contador++){
var nome = readlineSync.question("Qual é o seu nome? ")
console.log("Atendimento: " + contador + " Bem Vinda " + nome)
var altura = readlineSync.questionFloat("Qual sua altura? ")
var peso = readlineSync.questionFloat("Qual é o seu peso? ")
var IMC = peso / (altura * altura)
console.log("Seu IMC é " + IMC.toFixed(2))

}