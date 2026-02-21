const readlineSync = require('readline-sync');

// Quanto quisermos que o retorno 

var valor_produto = readlineSync.questionFloat("Digite o valor do produto: ")

var custo_frete = readlineSync.questionFloat("Digite o custo do frete: ")

var valor_total = valor_produto + custo_frete

console.log("O valor do frete é: " + valor_total)

