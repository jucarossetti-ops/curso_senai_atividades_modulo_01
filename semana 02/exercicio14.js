

var produtoSazonal = true;
var produtoExcessoEstoque = true;
var valorDoProduto = 40;

if( produtoSazonal == true && produtoExcessoEstoque == false || valorDoProduto >= 50 ) {
console.log("Ganhou desconto" );
}



 // Operador lógico &&

if(produtoSazonal == true && produtoExcessoEstoque == true) {
    console.log("Ganhou desconto")
}

else{
    console.log("Não Ganhou desconto")
}

// Operador lógico ||

if(produtoSazonal == true || produtoExcessoEstoque == true) {
    console.log("Ganhou desconto")
}

else
    console.log("Não Ganhou desconto")