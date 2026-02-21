const readlineSync = require('readline-sync');

var produtoSazonal = readlineSync.question("O produto é Sazonal ?")

var ehProdutoSazonal = produtoSazonal == "Sim" ? true : false  // If ternário para decidir se o valor de uma variavel é um o outro

var ehprodutoExcessoEstoque = readlineSync.question("O produto tem exesso de estoque? ")

var produtoExcessoEstoque = produtoSazonal == "Sim" ? true : false

var valorDoProduto = readlineSync.questionFloat("Qual o valor do produto ?")


if(ehProdutoSazonal == true && ehprodutoExcessoEstoque == true || valorDoProduto >= 80)  {
    console.log("Ganhou desconto")
}
else {
    console.log(" Não Ganhou Desconto")
}

