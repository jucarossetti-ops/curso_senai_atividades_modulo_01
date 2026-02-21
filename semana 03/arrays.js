
const readlineSync = require('readline-sync');

var frutas = ["maça" , " banana" , " laranja "]

// length diz quantas coisas tem dentro do array - o tamanho

console.log(frutas.length)

// acessando o array - primeira posição

console.log(frutas[0])

// acessando o array ultima -1

var tamanho__frutas = frutas.length
console.log(frutas[tamanho__frutas - 1])

// adicionando um item array

var frutas = ["maça" , "laranja" , "kiwi"]

frutas.push("uva")

console.log(frutas) = frutas

// remover um último item do array

frutas.pop()

// adiciona um item no inicio do array

frutas.unshift("melão")

// remove o primeito item do array

frutas.shift("melão")
