// Objetivo: Criar uma função que retorne se a letra digitada é vogal ou não .

function LetraouVogal() {
  const readlineSync = require("readline-sync");

  var letra = readlineSync.question("Digite uma letra: ");

  if (
    letra == "a" ||
    letra == "e" ||
    letra == "i" ||
    letra == "o" ||
    letra == "u"
  ) {
    console.log("A letra informada é uma vogal ");
  } else {
    console.log("A letra é uma consoante ");
  }
}

LetraouVogal();
LetraouVogal();
