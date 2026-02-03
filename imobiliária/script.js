// Imobiliária
// Apartamentos para "Aluguel"
// Adicionar valor do condomínio
// Somar custo mensal total (inquilino)

//aqui será mostrado todos os imóveis da imobiliária, o valor, e se está para venda ou aluguel
const listaImoveis = [
    {id: 1, nome: 'Residencial Flores', valor: 450000.00, tipo: 'Venda'},
    {id: 2, nome: 'Edifício Central', valor: 2000.00, tipo: 'Aluguel'},
    {id: 3, nome: 'Vila Nova', valor: 1500.00, tipo: 'Aluguel'},
    {id: 4, nome: 'Cobertura Solar', valor: 900000.00, tipo: 'Venda'},
    {id: 5, nome: 'Loft Moderno', valor: 2800.00, tipo: 'Aluguel'}
];

// FILTER: Selecionar apenas "Aluguel"
//com isso, será filtrado para apenas imóveis que estão disponíveis exclusivamente para alguel
const imoveisAluguel = listaImoveis.filter(imovel => imovel.tipo === 'Aluguel');


//MAP: Adicionar Condomínio
//será adicionado uma porcentagem no valor do aluguel do imóvel
const imoveisComTotal = imoveisAluguel.map(imovel => {
    return {
        ...imovel,
        valorFinal: imovel.valor * 1.20 
    }
})


// REDUCE: Calcular faturamento mensal total
//Por último, será feito o cálculo do valor total dos três imóveis para aluguel
const faturamentoTotal = imoveisComTotal.reduce((acumulador, item) => {
    return acumulador + item.valorFinal; 
}, 0);

//Aqui podemos ver como ficou o relatório final
console.log(`---- RELATÓRIO FINANCEIRO (IMOBILIÁRIA) ----`);
console.log(`Imóveis alugados analisados: ${imoveisComTotal.length}`);
console.log(`Receita Mensal Prevista (Aluguel + Condomínio): R$ ${faturamentoTotal.toFixed(2)}`);