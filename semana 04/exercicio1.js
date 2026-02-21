const readlineSync = require("readline-sync");

var pet = {};

pet.nome = readlineSync.question("Qual é o nome do PET?");
pet.idade = readlineSync.questionInt("Qual é a idade do PET?");
pet.peso = readlineSync.questionFloat("Qual é o peso do PET?");
pet.cor_da_pelagem = readlineSync.question("Qual é a cor do PET?");

console.log(pet);

// var referencia

var referencia_peso = readlineSync.questionFloat(
  "Qual é o valor de referência ?"
);

console.log(referencia_peso);

var limite_peso = (referencia_peso * 20) / 100;

console.log(limite_peso);

if (pet.peso > referencia_peso + limite_peso) {
  pet.obesidade = true;
} else {
  pet.obesidade = false;
}

console.log(pet.obesidade);
