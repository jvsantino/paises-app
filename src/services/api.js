// Endpoint da APICountries que retorna a lista de todos os países
const URL_API = 'https://www.apicountries.com/countries';

export async function buscarPaises() {
  const resposta = await fetch(URL_API);

  // fetch só cai no catch em falha de rede, então checamos o status HTTP aqui
  if (!resposta.ok) {
    throw new Error('Erro HTTP ' + resposta.status);
  }

  return resposta.json();
}
