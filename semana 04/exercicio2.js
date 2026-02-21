const readlineSync = require("readline-sync");

var aluno = {};

aluno.nome = readlineSync.question("Qual é o nome do Aluno? ");
aluno.matricula = readlineSync.questionInt("Qual é a matricula do Aluno? ");
aluno.media = readlineSync.questionFloat("Qual é a média do Aluno? ");
aluno.curso = readlineSync.question("Qual é o Curso do Aluno ?");

console.log(aluno);

if (aluno.media >= 7) {
  aluno.situacao = "Aprovado";
} else {
  aluno.situacao = "Reprovado";
}

console.log(aluno);
