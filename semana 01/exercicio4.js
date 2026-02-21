const readlineSync = require('readline-sync');

var nome_titular = readlineSync.question("Qual é o nome do titular do Cartão? ")

var numero_cartao = readlineSync.question("Qual é o número do Cartão? ")

var validade_do_cartao = readlineSync.question("Qual a validade do cartão (MM/YYYY)? ")

var cvv_do_cartao = readlineSync.question("Qual o CVV do cartão MM/AA ?")

console.log("Salvando dados do cartão ...")

console.log("Nome: " + nome_titular)

console.log("Numero do cartão: " + numero_cartao)

console.log("Validade: " + validade_do_cartao)

console.log("CVV: " + cvv_do_cartao)

console.log(">>>>>>> Cartão Salvo com Sucesso <<<<<<<<<<")
