// Nem recebe parametro, nem retorna nada

export function mostrarMenu() {
  console.log(`
    
    <<<<<<<<<<< MENU DO SOFTWARE >>>>>>>>>>>
    
    🧑‍⚕️ Cadastrar Paciente
    🔍 Consultar
    🙋‍♂️ Sair

    `);
}

// Recebe parametro e não retorna nada

export function mostrarSaudacao(nome) {
  console.log("Olá," + nome);
}

// Recebe parametro e retorna algo

export function raizQuadrada() {
  var resultado = Math.sqrt(numero);
  return resultado;
}
