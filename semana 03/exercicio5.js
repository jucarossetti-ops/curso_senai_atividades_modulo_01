// Crie um algoritimo que solicite 5 itens de uma lista de supermercado, armazene em um array e exiba no terminal

const readlineSync = require('readline-sync');

var lista_de_supermercado = []
var contador = 1

for(contador; contador <= 5;contador++) {
    var lista_de_compras = readlineSync.question("Digite sua lista de compras? ")
    lista_de_supermercado.push(lista_de_compras)
}

console.log(lista_de_supermercado)