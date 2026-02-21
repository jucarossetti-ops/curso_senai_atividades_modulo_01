// ...existing code...
const readlineSync = require('readline-sync');

var reclamacao = readlineSync.question("Digite aqui sua reclamação: ");

var reclamacaoComLetrasMinusculas = reclamacao.toLowerCase();

if (reclamacaoComLetrasMinusculas.includes("burlar")) {
    reclamacao = reclamacao.replace(/burlar/gi, "[ADULTERAR]");
}

if (reclamacaoComLetrasMinusculas.includes("ladrao")) {
    reclamacao = reclamacao.replace(/ladrao/gi, "[MAU-CARÁTER]");
}

if (reclamacaoComLetrasMinusculas.includes("catatau")) {
    reclamacao = reclamacao.replace(/catatau/gi, "[RAZÃO SOCIAL]");
}

var regexCpf = /\d{3}\.?\d{3}\.?\d{3}-?\d{2}/g;

if (regexCpf.test(reclamacao)) {
    reclamacao = reclamacao.replace(regexCpf, "[DADOS-PESSOAIS]");
}

console.log(reclamacao);
// ...existing code...