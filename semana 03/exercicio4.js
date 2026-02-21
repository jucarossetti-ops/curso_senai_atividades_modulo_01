
// Crie um algoritimo que solicite o nome de 10 convidados e ao final mostre o nome do primeiro e o último convidado

const readlineSync = require('readline-sync');

var nomes = []
var contador = 1

for(contador; contador <= 10;contador++) {
    var nome = readlineSync.question("Qual é o nome do convidado? ")
    nomes.push(nome)
}

var tamanho_nomes = nomes.length

console.log("primeiro nome: " + nomes[0])
console.log("ultimo nome: " + nomes[tamanho_nomes-1])