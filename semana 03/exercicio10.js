/* Objetivo: Crie um algoritmo para ajudar uma empresa a calcular o décimo quarto salário dos funcionários. 

O programa deve solicitar: 

o lucro obtido em cada um dos 12 meses do ano; 
a quantidade de funcionários; 
o salário de cada funcionário; 
e a meta de lucro anual da empresa. 

Ao final, o algoritmo deve verificar se a meta foi atingida e, caso positivo, calcular o valor do décimo quarto salário para cada funcionário.

Caso contrário, informar que a meta não foi alcançada e o benefício não será pago. */

/* var salario_de_cada_funcionario = [] */

const readlineSync = require('readline-sync');

var lucro_mensal = []

var contador_lucro_mensal = 1

var lucro_total = 0


for(contador_lucro_mensal; contador_lucro_mensal <=12; contador_lucro_mensal++ ){
    var lucro = readlineSync.questionFloat("Qual é o lucro do " + contador_lucro_mensal + "mês")
    lucro_mensal.push(lucro)
    lucro_total = lucro_total + lucro
}

var quantidade_de_funcionarios = readlineSync.questionInt("Qual a quantidade de funcionários ?")

var meta_de_lucro = readlineSync.questionFloat("Qual é a meta de lucro? ")

if(lucro_total >= meta_de_lucro){
    var resultado = (lucro_total - meta_de_lucro) / quantidade_de_funcionarios

    console.log("O décimo quarto para " + quantidade_de_funcionarios  + " é " + resultado)
}
else{
console.log("Não batemos a meta :( ")
}

console.log("O lucro total é de " + lucro_total)






