// ===== Central de Utilidades - Etapa 1 (prompt/alert) =====

// ---------- Funções auxiliares ----------
function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// Lê um número via prompt. Retorna null (cancelou), NaN (inválido) ou o número.
function lerNumero(mensagem) {
  const texto = prompt(mensagem);
  if (texto === null) return null;
  return texto.trim() === "" ? NaN : Number(texto.replace(",", "."));
}

// ---------- a) Descontos ----------
function calcularPrecoFinal(preco, percentual) {
  return preco - (preco * percentual) / 100;
}

function calculadoraDescontos() {
  const preco = lerNumero("Preço original do produto (R$):");
  if (preco === null) return;
  const desconto = lerNumero("Percentual de desconto (%):");
  if (desconto === null) return;

  if (isNaN(preco) || isNaN(desconto) || preco <= 0 || desconto < 0 || desconto > 100) {
    alert("Dados inválidos! Informe um preço maior que zero e um desconto entre 0 e 100.");
    return;
  }
  const precoFinal = calcularPrecoFinal(preco, desconto);
  const economia = preco - precoFinal;
  alert(
    "CALCULADORA DE DESCONTOS\n\n" +
    "Preço original: " + formatarMoeda(preco) + "\n" +
    "Desconto (" + desconto + "%)\n" +
    "Valor economizado: " + formatarMoeda(economia) + "\n" +
    "Preço final: " + formatarMoeda(precoFinal)
  );
}

// ---------- b) Parcelas ----------
function calcularParcela(total, quantidade) {
  return total / quantidade;
}

function calculadoraParcelas() {
  const total = lerNumero("Valor total da compra (R$):");
  if (total === null) return;
  const parcelas = lerNumero("Quantidade de parcelas:");
  if (parcelas === null) return;

  if (isNaN(total) || total <= 0) {
    alert("Valor da compra inválido! Informe um valor maior que zero.");
  } else if (isNaN(parcelas) || !Number.isInteger(parcelas) || parcelas < 1) {
    alert("Quantidade de parcelas inválida! Informe um número inteiro maior ou igual a 1.");
  } else {
    alert(
      "CALCULADORA DE PARCELAS\n\n" +
      "Valor total: " + formatarMoeda(total) + "\n" +
      "Quantidade de parcelas: " + parcelas + "\n" +
      "Valor de cada parcela: " + formatarMoeda(calcularParcela(total, parcelas))
    );
  }
}

// ---------- c) Investimentos ----------
function simularInvestimento(inicial, aporte, taxa, meses) {
  let saldo = inicial;
  for (let mes = 1; mes <= meses; mes++) {
    saldo = saldo * (1 + taxa / 100); // rendimento sobre o saldo acumulado
    saldo = saldo + aporte;           // aporte ao final do mês
  }
  return saldo;
}

function simuladorInvestimentos() {
  const inicial = lerNumero("Valor inicial do investimento (R$):");
  if (inicial === null) return;
  const aporte = lerNumero("Aporte mensal (R$):");
  if (aporte === null) return;
  const taxa = lerNumero("Taxa de rendimento mensal (%):");
  if (taxa === null) return;
  const meses = lerNumero("Período do investimento (meses):");
  if (meses === null) return;

  if (isNaN(inicial) || isNaN(aporte) || isNaN(taxa) || isNaN(meses) ||
      inicial < 0 || aporte < 0 || taxa < 0 || !Number.isInteger(meses) || meses < 1) {
    alert("Dados inválidos! Valores não podem ser negativos e o período deve ser um número inteiro de meses (mínimo 1).");
    return;
  }
  const saldoFinal = simularInvestimento(inicial, aporte, taxa, meses);
  const totalInvestido = inicial + aporte * meses;
  alert(
    "SIMULADOR DE INVESTIMENTOS\n\n" +
    "Saldo final: " + formatarMoeda(saldoFinal) + "\n" +
    "Total investido: " + formatarMoeda(totalInvestido) + "\n" +
    "Rendimento obtido: " + formatarMoeda(saldoFinal - totalInvestido)
  );
}

// ---------- d) Divisor de despesas (Etapa 2: arrays e objetos) ----------

// Cria um objeto que representa uma despesa
function criarDespesa(descricao, valor) {
  return { descricao: descricao, valor: valor };
}

// Percorre o array somando o valor de cada despesa
function calcularTotal(despesas) {
  let total = 0;
  for (const despesa of despesas) {
    total += despesa.valor;
  }
  return total;
}

// Percorre o array montando o texto com o detalhamento
function montarDetalhamento(despesas) {
  let texto = "";
  for (let i = 0; i < despesas.length; i++) {
    texto += (i + 1) + ". " + despesas[i].descricao + ": " + formatarMoeda(despesas[i].valor) + "\n";
  }
  return texto;
}

// Solicita uma despesa ao usuário. Retorna o objeto, ou null se cancelar.
// Repete a pergunta enquanto os dados forem inválidos.
function lerDespesa() {
  while (true) {
    const descricao = prompt("Descrição da despesa (ex.: Almoço):");
    if (descricao === null) return null;
    const valor = lerNumero("Valor da despesa (R$):");
    if (valor === null) return null;

    if (descricao.trim() === "") {
      alert("Descrição inválida! Informe um nome para a despesa.");
    } else if (isNaN(valor) || valor <= 0) {
      alert("Valor inválido! Informe um número maior que zero.");
    } else {
      return criarDespesa(descricao.trim(), valor);
    }
  }
}

// Solicita a quantidade de pessoas, repetindo até receber um inteiro >= 1.
function lerQuantidadePessoas() {
  while (true) {
    const pessoas = lerNumero("Quantidade de pessoas na divisão:");
    if (pessoas === null) return null;
    if (isNaN(pessoas) || !Number.isInteger(pessoas) || pessoas <= 0) {
      alert("Quantidade inválida! Informe um número inteiro maior que zero.");
    } else {
      return pessoas;
    }
  }
}

function divisorDespesas() {
  const despesas = []; // array que armazena os objetos de despesa
  let continuar = true;

  while (continuar) {
    const despesa = lerDespesa();
    if (despesa === null) break; // usuário cancelou
    despesas.push(despesa);
    continuar = confirm(
      "Despesa adicionada: " + despesa.descricao + " (" + formatarMoeda(despesa.valor) + ")\n\n" +
      "Deseja informar outra despesa?"
    );
  }

  if (despesas.length === 0) {
    alert("Nenhuma despesa foi informada.");
    return;
  }

  const pessoas = lerQuantidadePessoas();
  if (pessoas === null) return;

  const total = calcularTotal(despesas);
  alert(
    "DIVISOR DE DESPESAS\n\n" +
    "Total das despesas: " + formatarMoeda(total) + "\n" +
    "Quantidade de pessoas: " + pessoas + "\n" +
    "Valor por pessoa: " + formatarMoeda(total / pessoas) + "\n\n" +
    "Despesas cadastradas (" + despesas.length + "):\n" + montarDetalhamento(despesas)
  );
}

// ---------- Menu principal ----------
function iniciar() {
  let opcao;
  do {
    opcao = prompt(
      "CENTRAL DE UTILIDADES\n\n1 - Calculadora de descontos\n2 - Calculadora de parcelas\n" +
      "3 - Simulador de investimentos\n4 - Divisor de despesas\n0 - Sair\n\nEscolha uma opção:"
    );
    if (opcao === null) opcao = "0";
    switch (opcao.trim()) {
      case "1": calculadoraDescontos(); break;
      case "2": calculadoraParcelas(); break;
      case "3": simuladorInvestimentos(); break;
      case "4": divisorDespesas(); break;
      case "0": alert("Até logo!"); break;
      default: alert("Opção inválida! Escolha um número de 0 a 4.");
    }
  } while (opcao.trim() !== "0");
}

// Abre o menu quando o usuário clica no botão da página
document.getElementById("btn-iniciar").addEventListener("click", iniciar);
