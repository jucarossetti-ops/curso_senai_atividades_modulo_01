const readlineSync = require('readline-sync');

var letra = readlineSync.question("Digite uma letra: ")

if(letra == "a" || letra == "e" || letra ==  "i" || letra == "o" || letra =="u" ){
    console.log("A letra informada é uma vogal ")

}

else{
    console.log("A letra é uma consoante ")

}

