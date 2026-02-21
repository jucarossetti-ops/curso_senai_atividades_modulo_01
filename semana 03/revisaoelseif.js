const readlineSync = require('readline-sync');

// 1 carne peixe frango camarão - > hoje tem churrasco
// 2 batata cenoura ou milho - > hoje tem churrasco vegano
// hoje não tem chuarraso

var produto = readlineSync.question("Digite o nome do produto: ")

if(produto == "Carne"|| produto == "Peixe" || produto == "Frango") {
    console.log("Hoje tem churrasco")
}
else if(produto == "Batata"  || produto == "Milho" || produto == "Cenoura") {
    console.log("Churrasco Vegano")
}
else{
    console.log("Hoje não tem Churrasco")
}