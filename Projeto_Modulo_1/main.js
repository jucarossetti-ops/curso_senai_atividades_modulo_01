const readline = require("readline-sync");
const { exibirMenu, sobreSoftware } = require("./utils/funcao");
const { calcularInss } = require("./utils/inss");
const { calcularImpostodeRenda } = require("./utils/imposto_renda");
const { calcularSalarioLiquido } = require("./utils/salario_liquido");
const { calcularFGTS } = require("./utils/fgts");
const { formatarDinheiro } = require("./utils/dinheiro");
const { calcularSalarioFerias } = require("./utils/salario_ferias");

var empresa = {
  nome: "",
  razao_social: "",
  cnpj: "",
  inscricao_estadual: "",
  areas_atuacao: [],
  meta_anual: [],
  dataFundacao: "",
  endereco: {
    logradouro: "",
    numero: "",
    complemento: "",
    bairro: "",
    cidade: "",
    estado: "",
    cep: "",
  },
  contato: {
    telefone: "",
    email: "",
    site: "",
  },
  funcionarios: [],
};

var continuar = true;

while (continuar == true) {
  exibirMenu();
  var selecao = readline.questionInt("Qual operação deseja selecionar? ");

  if (selecao == 1) {
    console.log(sobreSoftware());
  } else if (selecao == 2) {
    var salario = readline.questionFloat("Qual o salário do colaborador? ");
    console.log(
      "===================== Umbrella Calculator (Salário Liquido) =========================="
    );
    console.log(
      " 🤑 Salário do Bruto do Colaborador é " + formatarDinheiro(salario)
    );
    console.log(
      "======================================================================================"
    );
    calcularInss(salario);
    console.log(
      " 🤓  O valor do INSS a ser descontado é " +
        formatarDinheiro(calcularInss(salario))
    );
    console.log(
      "======================================================================================="
    );
    calcularImpostodeRenda(salario);
    console.log(
      " 🦁 O valor do IRRF a ser descontado é " +
        formatarDinheiro(calcularImpostodeRenda(salario))
    );
    console.log(
      "======================================================================================="
    );
    console.log(
      " 🌟 O valor do salário liquido é " +
        formatarDinheiro(calcularSalarioLiquido(salario))
    );
    console.log(
      "======================================================================================="
    );
    console.log(
      " 👵🏼 O valor do FGTS é " + formatarDinheiro(calcularFGTS(salario))
    );
    console.log(
      "======================================================================================="
    );
    console.log(
      "======================== Memória do calculo ==========================================="
    );
    console.log(" Salário Liquido = Salario Bruto - INSS - IRRF ");
    console.log(
      "========================================================================================"
    );
  } else if (selecao == 3) {
    var nome_da_empresa = readline.question("Qual o nome da empresa? ");
    empresa.nome = nome_da_empresa;
    var razao_social = readline.question(" Qual a razão social da empresa? ");
    empresa.razao_social = razao_social;
    var cnpj = readline.question("Qual é o CNPJ da empresa? ");
    empresa.cnpj = cnpj;
    var inscricao_estadual = readline.question(
      "Qual a inscrição estadual da empresa? "
    );
    empresa.inscricao_estadual = inscricao_estadual;
    var data_da_fundacao = readline.question(
      " Qual a data de fundação da empresa? "
    );
    empresa.dataFundacao = data_da_fundacao;
  } else if (selecao == 4) {
    var logradouro = readline.question(" Qual o logradouro da empresa? ");
    empresa.endereco.logradouro = logradouro;
    var numero = readline.question(" Qual o nº da empresa? ");
    empresa.endereco.numero = numero;
    var complemento = readline.question(
      " Qual é o complemento do endereço da empresa? "
    );
    empresa.endereco.complemento = complemento;
    var bairro = readline.question(" Qual é o bairro da empresa ? ");
    empresa.endereco.bairro = bairro;
    var cidade = readline.question(" Qual é a cidade da empresa? ");
    empresa.endereco.cidade = cidade;
    var estado = readline.question("Qual é o Estado da Empresa? ");
    empresa.endereco.estado = estado;
    var cep = readline.question("Qual é o CEP? ");
    empresa.endereco.cep = cep;
  } else if (selecao == 5) {
    var telefone = readline.question(" Qual é o telefone da empresa? ");
    empresa.contato.telefone = telefone;
    var email = readline.question("Qual o e-mail da empresa? ");
    empresa.contato.email = email;
    var site = readline.question(" Qual é o site da empresa ? ");
    empresa.contato.site = site;
  } else if (selecao == 6) {
    empresa.meta_anual = [];
    var contador = 0;
    for (contador; contador < 12; contador++) {
      let mesAtual = contador + 1;
      let meta = readline.questionFloat("Qual a meta mensal? ");
      empresa.meta_anual.push(meta);
    }
  } else if (selecao == 7) {
    empresa.areas_atuacao = [];
    var contador = 0;
    for (contador; contador < 4; contador++) {
      let areasAtuacao = contador + 1;
      let atuacao = readline.question("Qual a are de atuacao? ");
      empresa.areas_atuacao.push(atuacao);
    }
  } else if (selecao == 8) {
    console.log(
      `=========================================================================== 
                     CADASTRO COMPLETO : UMBRELLA CORPORATION 
============================================================================

📋 Dados da Empresa:`
    );
    console.log("✅ Nome Fantasia: " + empresa.nome);
    console.log("✅ Razão Social: " + empresa.razao_social);
    console.log("✅ CNPJ: " + empresa.cnpj);
    console.log("✅ Inscrição Estadual: " + empresa.inscricao_estadual);
    console.log("✅ Data de Fundacao: " + empresa.dataFundacao);
    console.log(`
    Areas de Atuacao:`);
    console.log("💫" + empresa.areas_atuacao[0]);
    console.log("💫" + empresa.areas_atuacao[1]);
    console.log("💫" + empresa.areas_atuacao[2]);
    console.log("💫" + empresa.areas_atuacao[3]);
    console.log(`
    Metas Anuais:`);
    console.log(
      "📈 " +
        "A meta de Janeiro será:" +
        formatarDinheiro(empresa.meta_anual[0])
    );
    console.log(
      "📈 " +
        "A meta de Fevereiro será:" +
        formatarDinheiro(empresa.meta_anual[1])
    );
    console.log(
      "📈 " + "A meta de Março será:" + formatarDinheiro(empresa.meta_anual[2])
    );
    console.log(
      "📈 " + "A meta de Abril será:" + formatarDinheiro(empresa.meta_anual[3])
    );
    console.log(
      "📈 " + "A meta de Maio será:" + formatarDinheiro(empresa.meta_anual[4])
    );
    console.log(
      "📈 " + "A meta de Junho será:" + formatarDinheiro(empresa.meta_anual[5])
    );
    console.log(
      "📈 " + "A meta de Julho será:" + formatarDinheiro(empresa.meta_anual[6])
    );
    console.log(
      "📈 " + "A meta de Agosto será:" + formatarDinheiro(empresa.meta_anual[7])
    );
    console.log(
      "📈 " +
        "A meta de Setembro será:" +
        formatarDinheiro(empresa.meta_anual[8])
    );
    console.log(
      "📈 " +
        "A meta de Outubro será:" +
        formatarDinheiro(empresa.meta_anual[9])
    );
    console.log(
      "📈 " +
        "A meta de Novembro será:" +
        formatarDinheiro(empresa.meta_anual[10])
    );
    console.log(
      "📈 " +
        "A meta de Dezembro será:" +
        formatarDinheiro(empresa.meta_anual[11])
    );
    console.log(`
_________________________________________________________________________________`);
    var soma = empresa.meta_anual.reduce((acc, curr) => acc + curr, 0);
    console.log("💵 O total anual previsto é de " + formatarDinheiro(soma));
    console.log(`
    🏢 Endereço: `);
    console.log(
      empresa.endereco.logradouro +
        "  " +
        empresa.endereco.numero +
        "  " +
        empresa.endereco.complemento
    );
    console.log(empresa.endereco.bairro);
    console.log(empresa.endereco.cidade + "-" + empresa.endereco.estado);
    console.log(empresa.endereco.cep);
    console.log(`

    ☎️   Contato: `);
    console.log(empresa.contato.telefone);
    console.log(empresa.contato.email);
    console.log(empresa.contato.site);
  } else if (selecao == 9) {
    var funcionarios = {};
    funcionarios.nome = readline.question("Qual o nome do Colaborador? ");
    funcionarios.cpf = readline.question("Qual o CPF do Colaborador? ");
    funcionarios.genero = readline.question("Qual o genero do Colaborador? ");
    funcionarios.estadocivil = readline.question(
      "Qual o estado civil do Colaborador? "
    );
    funcionarios.idade = readline.question("Qual a idade do Colaborador? ");
    funcionarios.salario_bruto = readline.questionFloat(
      "Qual o salário bruto do Colaborador? "
    );
    empresa.funcionarios.push(funcionarios);
  } else if (selecao == 10) {
    console.log(
      `======================= Quadro de Funcionários ==================================`
    );
    console.log(
      "A empresa possui: " + empresa.funcionarios.length + " Funcionários"
    );
    console.log(
      "O nome do primeiro funcionario(a) é " + empresa.funcionarios[0].nome
    );
    console.log(
      "O salário bruto do primeiro funcionário(a) é: " +
        formatarDinheiro(empresa.funcionarios[0].salario_bruto)
    );
    var ultimoIndice = empresa.funcionarios.length - 1;
    console.log(
      "O nome do último funcionário(a) é: " +
        empresa.funcionarios[ultimoIndice].nome
    );
    var ultimoIndicesalario = empresa.funcionarios.length - 1;
    console.log(
      "O Salário do último funcionário(a) é: " +
        formatarDinheiro(empresa.funcionarios[ultimoIndice].salario_bruto)
    );
    console.log("Quadro Completo de Colaboradores:");
    for (var funcionario of empresa.funcionarios) {
      console.log(
        "| Nome: " +
          funcionario.nome.padEnd(25) +
          "| Salário Bruto: " +
          formatarDinheiro(funcionario.salario_bruto) +
          " |"
      );
    }
  } else if (selecao == 11) {
    console.log("========================================");
    console.log("  💰 EMISSÃO DE FOLHA DE PAGAMENTO       ");
    console.log("========================================");

    var data_atual = new Date().toLocaleDateString();
    console.log("Data: " + data_atual);
    var listaFuncionarios = empresa.funcionarios;

    var totalBruto = 0;
    var totalInss = 0;
    var totalIrrf = 0;
    var totalFgts = 0;

    if (listaFuncionarios.length == 0) {
      console.log("Nenhum funcionário cadastrado para emitir a folha.");
    } else {
      for (var funcionario of listaFuncionarios) {
        var salarioBruto = funcionario.salario_bruto;
        var descontoInss = calcularInss(salarioBruto);
        var descontoIrrf = calcularImpostodeRenda(salarioBruto);
        var salarioLiquido = calcularSalarioLiquido(salarioBruto);
        var fgts = calcularFGTS(salarioBruto);
        var salarioFerias = calcularSalarioFerias(salarioBruto);

        totalBruto += salarioBruto;
        totalInss += descontoInss;
        totalIrrf += descontoIrrf;
        totalFgts += fgts;

        console.log("\n=============================================");
        console.log(
          "        HOLERITE POR FUNCIONÁRIO - COMPETÊNCIA " + data_atual
        );
        console.log("================================================");
        console.log(`Empresa: ${empresa.nome} | CNPJ: ${empresa.cnpj}`);
        console.log(`Funcionário: ${funcionario.nome}`);
        console.log("----------------------------------------");
        console.log(`Salário Bruto:    R$ ${formatarDinheiro(salarioBruto)}`);
        console.log(`(-) Desconto INSS: R$ ${formatarDinheiro(descontoInss)}`);
        console.log(`(-) Desconto IRRF: R$ ${formatarDinheiro(descontoIrrf)}`);
        console.log("----------------------------------------");

        console.log(`Salário Líquido:  R$ ${formatarDinheiro(salarioLiquido)}`);
        console.log("----------------------------------------");

        console.log(`FGTS a Depositar: R$ ${formatarDinheiro(fgts)}`);
        console.log(
          `Direito a Férias: R$ ${formatarDinheiro(
            salarioFerias
          )} (Bruto + 1/3)`
        );
        console.log("========================================");
      }
      var totalLiquido = totalBruto - totalInss - totalIrrf;

      console.log("\n\n=============================================");
      console.log("       📋 RESUMO TOTAL DA FOLHA               ");
      console.log("=============================================");

      console.log(
        "🟩 Total Salários Brutos: R$ " + formatarDinheiro(totalBruto)
      );
      console.log(
        "➖ Total Descontos INSS:  R$ " + formatarDinheiro(totalInss)
      );
      console.log(
        "➖ Total Descontos IRRF:  R$ " + formatarDinheiro(totalIrrf)
      );
      console.log("---------------------------------------------");
      console.log(
        "✅ Total Líquido a Pagar: R$ " + formatarDinheiro(totalLiquido)
      );

      console.log("\nℹ️ INFORMAÇÕES ADICIONAIS:");
      console.log(
        "💼 Total FGTS (8%):       R$ " + formatarDinheiro(totalFgts)
      );
      console.log("=============================================");
    }
  } else if (selecao == 0) {
    continuar = false;
    console.log("Saindo do sistema ...");
  } else {
    console.log("Opção Inválida");
  }
}
