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

// Converte a data que vem da API ("2025-07-10T00:00:00.000Z") para "10/07/2025".
// Usa os métodos UTC para o fuso do Brasil não mostrar o dia anterior.
export function formatarData(dataIso) {
  const data = new Date(dataIso);
  const dia = String(data.getUTCDate()).padStart(2, '0');
  const mes = String(data.getUTCMonth() + 1).padStart(2, '0');
  return `${dia}/${mes}/${data.getUTCFullYear()}`;
}

// Coloca as barras enquanto a pessoa digita: "10072025" vira "10/07/2025"
export function mascaraData(texto) {
  const numeros = texto.replace(/\D/g, '').slice(0, 8);
  if (numeros.length <= 2) return numeros;
  if (numeros.length <= 4) return `${numeros.slice(0, 2)}/${numeros.slice(2)}`;
  return `${numeros.slice(0, 2)}/${numeros.slice(2, 4)}/${numeros.slice(4)}`;
}

// Converte "10/07/2025" para "2025-07-10", o formato que a API espera.
// Devolve null se a data não existir (ex: 31/02/2025).
export function converterParaIso(dataBr) {
  const partes = dataBr.split('/');
  if (partes.length !== 3 || partes[2].length !== 4) return null;

  const [dia, mes, ano] = partes.map(Number);
  const data = new Date(Date.UTC(ano, mes - 1, dia));

  const dataExiste =
    data.getUTCFullYear() === ano && data.getUTCMonth() === mes - 1 && data.getUTCDate() === dia;

  if (!dataExiste) return null;
  return `${ano}-${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
}
