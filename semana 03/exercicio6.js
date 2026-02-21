
// Objetivo: Crie um algoritmo que simule as operações de uma fila de atendimento usando um Array. 

// Primeiramente, o programa deve solicitar e armazenar os nomes de 7 pessoas em um Array, e então exibir a lista completa para mostrar a fila inicial.

/* 1 - Quer colocar uma pessoa na fila de atendimento - push
   2 - Atender a pessoa do inicio da fila - shift
   3 - Exibir fila de atendimento - console.log()
   4 - Retirar a ultima pessoa da fila por causa da desistência - pop
   5 - Prioridade - unshift
   6 - Finalizar o código

*/


const readlineSync = require('readline-sync')

var fila_atendimento = []

var loop_atendimento = true

while(loop_atendimento = true) {

    var resposta = readlineSync.questionInt("Qual operação deseja fazer?")

if(resposta == 1) {

   var nome = readlineSync.question("Qual é o nome do paciente ?")
   fila_atendimento.push(nome)
   console.log("Adicionado a fila " + nome)
}

else if(resposta == 2) {
   console.log("Atendendo cliente ")
   console.log("Atendo cliente " + fila_atendimento[0])
   fila_atendimento.shift()
}

else if(resposta == 3) {
    
    var contador = 0

    var tamanho_fila_atendimento = fila_atendimento.length

    for(contador; contador < tamanho_fila_atendimento; contador++) {
        console.log(fila_atendimento[contador])
    }

if(resposta == 4) {
        var tamanho_fila_atendimento = fila_atendimento.length
        fila_atendimento.pop
        console.log(fila_atendimento[tamanho_fila_atendimento - 1] + "esta indo embora ...")
    }

else if(resposta == 5) {
        var nome = readlineSync.question("Qual é o nome do paciente com prioridade? ")
        fila_atendimento.unshift(nome)
    }

}

else{
    loop_atendimento = false
    console.log("Nenhuma opção foi escolhida")
}

console.log(fila_atendimento)


}
