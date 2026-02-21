// É uma forma de escrever uma expressão
/*
var cpf = "999.999.999-99"

var regexCPF = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/ // regex cpf

var regexCPFcep = /^\d{5}-\d{2}$/ // regex cpf

var dataNascimento = /^\d{2}[-\/]d{4}$/

if(regexCPFcep.test(cpf)){
    console.log("CEP válido" )
}

else{
    console.log("Não é um CEP válido")
}

*/

var cpf = "99999999999"
var cpfFormatado = cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/,"$1.$2.$3-$4")

console.log("O CPF é " + cpfFormatado)
