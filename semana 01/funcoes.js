const readlineSync = require('readline-sync');

function exibirMensagemBemVindo() {
    var nome = readlineSync.question("Qual é o seu Nome? ")
    console.log("Olá " + nome)
}

exibirMensagemBemVindo()
exibirMensagemBemVindo()
exibirMensagemBemVindo()

function soma(valorUm, valorDois) {
        return valorUm + valorDois
    }

    console.log(soma(10,50))
    console.log(soma(10,20))

