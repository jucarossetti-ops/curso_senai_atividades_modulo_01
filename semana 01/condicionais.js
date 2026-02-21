const readlineSync = require('readline-sync');

console.log(">>>>>>>>>> Escolinha JavaScript <<<<<<<<<<" )

var idade = readlineSync.questionFloat("Qual é a idade do aluno? ")

// Se tivermos condições para aplicar no código podemos usar o IF

if(idade < 12) {
    console.log("O aluno foi matriculado na turma infantil")
}

// Quando colocamos o && ele compara valores em um intervalo

if(idade >= 12 && idade <=14 ) {
    console.log("O aluno foi matriculado na turma A" )
}

if(idade >= 15 && idade <= 17) {
    console.log("O aluno foi matriculado na turma B")
}

if(idade > 17) {
    console.log("O alundo foi matriculado na turma C")
}
