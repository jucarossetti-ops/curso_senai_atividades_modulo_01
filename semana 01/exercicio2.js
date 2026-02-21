// Antes de fazer qualquer código relacionado a este módulo utilizar o seguinte comando: const readlineSync = require('readline-sync');

const readlineSync = require('readline-sync');

// Sempre que for fazer uma pergunta colocar o comando abaixo: readlineSync.question

var nome = readlineSync.question("Qual é o seu nome?")

// Sempre que quiser trazer a resposta utilizando as variaveis definidas colocar o comando: console.log e o texto que deseja, pois ele traz o que está na memória

console.log("Olá, " + nome + " Bem vindo ao mundo da programação!")

// Depois para executar o Script utilizar o seguinte comando no terminal: node nome_arquivo.js
