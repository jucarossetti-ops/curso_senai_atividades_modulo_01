// verificar se a senha digitada está dentro do limite entre 8 e 16 caracteres : Forte / Fraca

const readlineSync = require('readline-sync');


var senha = readlineSync.question("Defina sua senha: ")


if(senha.length >= 8 && senha.length <= 16){
 console.log("Senha Forte")
}

else {
    console.log("Senha Fraca, não atendeu critérios minimos")
}

