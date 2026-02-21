// Objetivo: Retornar o valor que deve ser pago pelo lanche .  Solicite o código do produto e a quantidade. Considere que a cada execução somente será calculado um item

const readlineSync = require('readline-sync');

console.log(">>>>> LANCHONETE DA JUJU <<<<<")

console.log("   Produto         Código     Valor  ")

console.log(" Cachorro quente   (100)      R$ 1,20")

console.log(" Bauru Simples     (101)      R$ 1,30")

console.log(" Bauru com Ovo     (102)      R$ 1,50")

console.log(" Hamburguer        (103)      R$ 1,20")

console.log(" Cheeseburguer     (104)      R$ 1,30")

console.log(" Refrigerante      (105)      R$ 1,00")

var produto = readlineSync.question("Por favor digite o código do seu pedido: ")

var quantidade = readlineSync.questionFloat("Por favor digite a quantidade do seu pedido: ")

if(produto == 100){
    produto_01 = console.log(1.20 * quantidade)
}

if(produto == 101){
     produto_02 = console.log(1.30 * quantidade)
}

if(produto == 102){
    produto_03 = console.log(1.50 * quantidade)
}

if(produto == 103){
    produto_04 = console.log(1.20 * quantidade)
}

if(produto == 104){
    produto_05 = console.log(1.30 * quantidade)
}

if(produto == 105){
    produto_06 = console.log(1.00 * quantidade)
}

