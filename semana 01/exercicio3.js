const readlineSync = require('readline-sync');

var cidade = readlineSync.question("Qual é a sua cidade? ")

var estado = readlineSync.question("Qual é o seu Estado? ")

console.log("Olá, você reside em " + cidade + " e no Estado de " + estado + "!")

