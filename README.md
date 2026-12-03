# Países do Mundo

Aplicativo em React Native com Expo que consome a API pública **APICountries** e mostra os países com bandeira, capital, região, população e outros detalhes.

Projeto feito para as atividades individuais de desenvolvimento mobile do curso de Análise e Desenvolvimento de Sistemas (Senac PE). A primeira versão listava os países em uma tela só. Na Atividade 05, o app ganhou navegação entre telas, React Native Paper e favoritos salvos no celular com AsyncStorage. Na Atividade 06 (App Full Stack), virou o frontend do **Diário de Viagens**: um CRUD de viagens salvas em uma API própria.

- **Backend (API Node.js + Express + Mongoose):** https://github.com/jvsantino/diario-viagens-api
- A versão da Atividade 05 está marcada com a tag `atividade-05`.

## Funcionalidades

- Lista de países carregada da API quando o app abre, com indicador de carregamento
- Mensagem de erro com botão "Tentar novamente" se a requisição falhar
- Busca por nome e filtro por região (Todos, América do Sul, Américas, Europa, Ásia, África e Oceania)
- Tela de detalhes com nome nativo, capital, região, sub-região, população, área, idiomas e moedas
- Favoritos: o coração no card ou o botão na tela de detalhes salva o país
- Os favoritos ficam salvos com AsyncStorage e continuam lá depois de fechar o app
- Números formatados no padrão brasileiro (ex: 212.559.409)

### Diário de Viagens (CRUD com o backend)

- **Cadastrar:** na tela de um país, o botão "Registrar viagem" abre o formulário com data, nota de 1 a 5 estrelas e comentário
- **Listar:** a aba Viagens busca as viagens na API e mostra bandeira, data, nota e comentário (puxe a lista para baixo para atualizar)
- **Editar:** o botão "Editar" abre o mesmo formulário já preenchido
- **Excluir:** o botão "Excluir" pede confirmação antes de apagar
- Validação no app (data real no formato DD/MM/AAAA, nota obrigatória) e mensagens de erro vindas da API

## Navegação

O app usa React Navigation com dois navegadores, um dentro do outro:

- **Pilha (native stack)** por fora, com três telas: `Inicio`, `Detalhes` e `ViagemForm`
- **Abas (bottom tabs)** dentro de `Inicio`, com as abas `Países`, `Favoritos` e `Viagens`

Ao tocar em um país, a tela `Detalhes` abre por cima e recebe o país pelos parâmetros da rota. O formulário `ViagemForm` recebe `pais` (cadastro) ou `viagem` (edição).

## Tecnologias

- React Native e Expo (SDK 58)
- JavaScript com componentes funcionais e Hooks
- React Navigation (native stack e bottom tabs)
- React Native Paper (tema, Card, Searchbar, Chip, List, Button)
- AsyncStorage para salvar os favoritos
- Context API para compartilhar os favoritos entre as telas
- `fetch` para consumir a APICountries e a API própria do Diário de Viagens

## API utilizada

- Endpoint: `https://www.apicountries.com/countries`
- Propriedades usadas: `name`, `nativeName`, `capital`, `region`, `subregion`, `population`, `area`, `languages`, `currencies`, `flags.png` e `alpha3Code` (como chave)

Observação: esse endereço redireciona para `https://countries.dev/countries`. O `fetch` segue o redirecionamento sozinho.

## Estrutura

```
paises-app/
├── App.js                         # tema, provider de favoritos e navegação
├── src/
│   ├── components/
│   │   └── PaisCard.js            # card de um país (lista e favoritos)
│   ├── config.js                  # endereço (IP) da API do Diário de Viagens
│   ├── context/
│   │   └── FavoritosContext.js    # favoritos + AsyncStorage
│   ├── screens/
│   │   ├── ListaScreen.js         # lista, busca e filtros
│   │   ├── DetalhesScreen.js      # detalhes do país
│   │   ├── FavoritosScreen.js     # países favoritados
│   │   ├── ViagensScreen.js       # lista de viagens, editar e excluir
│   │   └── ViagemFormScreen.js    # formulário de cadastro e edição
│   ├── services/
│   │   ├── api.js                 # chamada à APICountries
│   │   └── viagensApi.js          # CRUD na API do Diário de Viagens
│   └── utils/
│       └── formatar.js            # formatação de números, regiões e datas
├── index.js
├── app.json
└── package.json
```

## Como executar

Pré-requisitos: Node.js (versão 20.19 ou mais nova) no computador e o app **Expo Go** no celular.

**1. Suba o backend primeiro.** Siga o README do [diario-viagens-api](https://github.com/jvsantino/diario-viagens-api) até aparecer `API rodando em http://localhost:3000`.

**2. Aponte o app para a API.** No Windows, rode `ipconfig` e copie o **Endereço IPv4** da Wi-Fi. Coloque esse IP no arquivo `src/config.js`:

```js
export const API_URL = 'http://192.168.0.10:3000'; // troque pelo seu IP
```

**3. Rode o app:**

```bash
git clone https://github.com/jvsantino/paises-app.git
cd paises-app
npm install
npx expo start
```

Escaneie o QR Code com o Expo Go (Android) ou com a câmera do iPhone. O celular e o computador precisam estar na mesma Wi-Fi, porque o app acessa a API pelo IP do computador. Se não conectar, use `npx expo start --tunnel ngrok` (antes, rode `npm install --no-save @expo/ngrok`).

## Autor

João Victor Santino
