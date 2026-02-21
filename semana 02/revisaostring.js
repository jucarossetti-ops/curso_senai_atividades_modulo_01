const readlineSync = require('readline-sync');

var texto = readline.readlineSync.question("Digite o texto: ")

var opcao = readlineSync.question("Digite a opção Desejada: ")

if(opcao == "1"){
    console.log("Você escolheu LowerCase()")
    console.log(texto.toUpperCase())
}
    