
const readlineSync = require('readline-sync');

var numero_pessoas = readlineSync.question("Quantas pessoas tem na casa? ")

var contador = 1
var salarios = []
var soma = 0

for(contador; contador <= numero_pessoas; contador++) {
    var renda = readlineSync.questionFloat("Qual a renda da pessoa? ")
    salarios.push(renda)
    soma = renda + soma
}

var media_salarios = soma / numero_pessoas

if(media_salarios <= 1500) {
    console.log("Beneficio Concedido")
}
else{
    console.log("Beneficio Negado ")
}
console.log(soma)
console.log(media_salarios)