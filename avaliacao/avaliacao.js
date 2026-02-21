
/* var idade = "25"
var ano = 2024

console.log(idade + 2024)
*/

// > 700 - não pode estar na linha de negativados

const readlineSync = require('readline-sync');

var s = "       ##START##_JavaScript_é_incrivel.    "

var resultado = s.trim()

.replace("##START##_"," ")

.substring(0, 10)

.replace("_" , " ")

.slice(0 , 7)

.toUpperCase()

.repeat (2)

.substring(5, 12)

console.log(resultado)


