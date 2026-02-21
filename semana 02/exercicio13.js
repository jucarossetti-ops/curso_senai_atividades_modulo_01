// Contexto: O sistema de uma escola (ou universidade) precisa converter a nota numérica final de um aluno em um Conceito (Letra), para fins de histórico e avaliação. O sistema deve seguir uma tabela de classificação rigorosa, onde apenas um conceito é possível para cada nota. Crie uma função que retorne o qual conceito aplicado.


const readlineSync = require('readline-sync');


function ClassificarNota() {

if(nota >= 9 && nota <= 10) {
    return("Conceito A: Excelente!" )
}

else if(nota >= 7.0 && nota <= 8.9) {
    return("Conceito B: Bom!" )
}

else if(nota >= 5.0 && nota <= 6.9) {
    return("Conceito C: Sulficiente!" )
}

else  {
    return("Conceito D: Reprovado!" )
}

}

var nota = readlineSync.questionFloat("Digite a nota do Aluno: ")

console.log(" O aluno é um " + ClassificarNota() )






