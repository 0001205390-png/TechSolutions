/*CONTEXTO DO DESAFIO:
PARTE 1: DEFINIÇÃO DE DADOS DO PROJETO*/

const nome = "padariaCental"
const projetos =[
    "LANDING_PAGE",
    "INSTITUCIONAL",
    "E-COMMERCE"
]
const horasEstimadas = 40 
const valorHora = 75.00
const taxaServidor = 150.00
const clienteParceiro = true
const prazoUrgente = false
const codigoPromocional = "100"

/* PARTE 2: FUNÇÃO TRADICIONAL DE CUSTO BRUTO COM PARÂMETRO PADRÃO*/
function calcularCustoBruto(horasEstimadas, valorHora, taxaServidor = 120.00) {
    const custoMaoDeObra = horasEstimadas * valorHora

    const custoTotal = custoMaoDeObra + taxaServidor

    return custoTotal
}

const custoBruto = calcularCustoBruto(horasEstimadas, valorHora, taxaServidor)

/* PARTE 3: CLASSIFICAÇÃO DO PORTE DO PROJETO (ESTRUTURA CONDICIONAL)*/
function classificarPorteProjeto(horas) {

    if (horas <= 20) {
        return "PORTE PEQUENO"
    } 
    else if (horas <= 50) {
        return "PORTE MÉDIO"
    } 
    else {
        return "PORTE GRANDE"
    }
}

const porteProjeto = classificarPorteProjeto(horasEstimadas)

/*PARTE 4: AVALIAÇÃO DE DESCONTO E CONDIÇÃO COMERCIAL*/

function calcularDesconto(valorBruto, eParceiro, codigoCupom) {

    let percentualDesconto = 0

    if (eParceiro === true && codigoCupom === 100) {
        percentualDesconto = 0.15
    } 
    else if (eParceiro === true) {
        percentualDesconto = 0.10
    }

    const desconto = valorBruto * percentualDesconto

    return desconto
}

const valorDesconto = calcularDesconto(custoBruto, clienteParceiro, codigoPromocional)
/*PARTE 5: TAXA DE URGÊNCIA (OPERADOR TERNÁRIO OU IF SIMPLES)*/

function calcularTaxaUrgencia(valorBruto, prazoUrgente) {

    if (prazoUrgente === true) {
        return valorBruto * 0.20
    } 
    else {
        return 0
    }
}

const adicionalUrgencia = calcularTaxaUrgencia(custoBruto, prazoUrgente);

/*PARTE 6: RESUMO DA PROPOSTA VIA FUNÇÃO ANÔNIMA (EXPRESSION)*/

const gerarRelatorioProposta = function(cliente, tipo, porte, bruto, desconto, urgencia, valorFinal) {

    console.log(`
==================================================
           PROPOSTA COMERCIAL • TECHSOLUTIONS
==================================================
Cliente: ${cliente}
Serviço: ${tipo} | Classificação: ${porte}
--------------------------------------------------
Valor Bruto dos Serviços:    R$ ${bruto.toFixed(2)}
Desconto Comercial Aplicado: R$ ${desconto.toFixed(2)}
Taxa Adicional de Urgência:  R$ ${urgencia.toFixed(2)}
--------------------------------------------------
VALOR TOTAL DA PROPOSTA:     R$ ${valorFinal.toFixed(2)}
==================================================
    `)

}

/*PARTE 7: EXECUÇÃO PRINCIPAL*/
const valorFinal = custoBruto - valorDesconto + adicionalUrgencia;

gerarRelatorioProposta(
    nomeCliente,
    tipoProjeto,
    porteProjeto,
    custoBruto,
    valorDesconto,
    adicionalUrgencia,
    valorFinal
)
