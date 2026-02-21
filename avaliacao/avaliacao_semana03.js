
const readlineSync = require('readline-sync');

var idade = readlineSync.questionFloat("Qual é a sua idade")

if (idade >= 18) { 
imprimir("Adulto: Acesso total.");
 } else if (idade >= 13) { 
imprimir("Adolescente: Acesso supervisionado.");
 }
 else if (idade >= 6) {
 imprimir("Criança: Acesso restrito."); }
 else { 
imprimir("Bebê: Acesso negado.");
 }