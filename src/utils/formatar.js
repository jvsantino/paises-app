// Nomes das regiões em português (a API devolve em inglês)
const REGIOES = {
  Africa: 'África',
  Americas: 'Américas',
  Asia: 'Ásia',
  Europe: 'Europa',
  Oceania: 'Oceania',
  Polar: 'Polar',
  Antarctic: 'Antártida',
  'Antarctic Ocean': 'Oceano Antártico',
};

export function traduzirRegiao(regiao) {
  return REGIOES[regiao] || regiao || 'Não informada';
}

// Formata números no padrão brasileiro (ex: 40.218.234)
export function formatarNumero(numero) {
  if (numero === undefined || numero === null) {
    return 'Não informado';
  }
  return numero.toLocaleString('pt-BR');
}

// Junta os nomes de uma lista de objetos (idiomas, moedas) em um texto só
export function juntarNomes(lista) {
  if (!lista || lista.length === 0) {
    return 'Não informado';
  }
  return lista.map((item) => item.name).join(', ');
}
