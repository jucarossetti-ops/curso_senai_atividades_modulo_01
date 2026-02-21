var menu = ` 

||||||| UMBRELLA CORPORATIONS ||||||||

         MENU DE SELEÇÕES
         
1 ) Informações sobre o Software
2 ) Calculadora de salário liquido
3 ) Editar dados básicos da empresa
4 ) Editar endereço da empresa
5 ) Editar dados de contato
6 ) Editar meta anual
7 ) Editar áreas de atuação
8 ) Exibir informações da empresa
9 ) Cadastrar novo funcionário
10 ) Exibir quadro de funicionários
11 ) Exibir folha de pagamento
0 ) Sair

`;

var software = `
  
########################################### SOBRE O SOFTWARE ##############################################

🖊️​  Autor: Juliana Rossetti 🖊️​

########################################### Descrição do Software #########################################

📒​ Software de Gestão Empresarial com foco em resultados. Sua empresa no centro da estratégia. Todas as suas
informações em um só lugar! Decisões estratégicas com base de dados, eficiência operacional garantida.

########################################### Funcionalidades ################################################

​🗃️  1 ) Informações sobre o Software:
>>> Exibe as informações do Software (autor e descrição);

​🧮​ 2 ) Calculadora de salário liquido:

>>> Calcula o salário liquido dos colaboradores (INSS e IRRF);
>>> Apresenta demonstrativo completo dos descontos;

​​✍️​  3 ) Editar dados básicos da empresa:
>>> Nome, Razão Social e CNPJ;
>>> Inscrição Estadual (I.E) e Data de Fundação;

​​✍️​  4 ) Editar endereço da empresa:
>>> Logradouro, Número e Complemento;
>>> Bairro, Cidade, Estado e CEP;

​​✍️​  5 ) Editar dados de contato:
>>> Telefone, E-mail e Site;

​​✍️​  6 ) Editar meta anual:
>>> Define Metas mensais (12 meses);
>>> Acompanhamento financeiro anual;

​​ ✍️​  7 ) Editar áreas de atuação:
>>> Cadastra até 4 àreas de atuação;

​​​💻 8 ) Exibir informações da empresa:
>>> Exibe as informações da empresa;

​​​📑​ 9 ) Cadastrar novo funcionário:
>>> Cadastra um novo funcionário;

  💻 10 ) Exibir quadro de funicionários:
>>> Exibe funcionários cadastrados;

  💻 11 ) Exibir folha de pagamento:
>>> Exibe a folha de pagamento;

​​​🏃​ 0 ) Sair
>>> Sai do sistema
`;

function exibirMenu() {
  console.log(menu);
}

function sobreSoftware() {
  console.log(software);
}

module.exports = { exibirMenu, sobreSoftware };
