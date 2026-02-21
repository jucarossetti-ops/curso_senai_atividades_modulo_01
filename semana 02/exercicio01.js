const readlineSync = require('readline-sync');

console.log(">>>>>>>> CALCULADORA DA JUJU <<<<<<<<<");

var entrada = readlineSync.questionFloat("Valor da entrada: ");
var saida = readlineSync.questionFloat("Valor da saida: ");

console.log("Operações: ");
console.log("+ para soma");
console.log("- para subtração");
console.log("* para multiplicação");
console.log("/ para divisão");

var operacao = readlineSync.question("Digite a operação: ");

// Estrutura if / else if / else
if (operacao == "+") {
    console.log("Resultado: " + (entrada + saida));
} 
else if (operacao == "-") {
    console.log("Resultado: " + (entrada - saida));
} 
else if (operacao == "*") {
    console.log("Resultado: " + (entrada * saida));
} 
else if (operacao == "/") {
    
    // Aqui você também pode evitar divisão por zero

    if (saida === 0) {
        console.log("Erro: divisão por zero não é permitida!");
        
    } else {
        console.log("Resultado: " + (entrada / saida));
    }
} 
else {
    // Caso o usuário digite um símbolo inválido
    console.log("Operação inválida! Tente novamente.");
}
