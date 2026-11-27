# Países do Mundo

Aplicativo em React Native com Expo que consome a API pública **APICountries** e mostra os países com bandeira, capital, região, população e outros detalhes.

Projeto feito para as atividades individuais de desenvolvimento mobile do curso de Análise e Desenvolvimento de Sistemas (Senac PE). A primeira versão listava os países em uma tela só. Na Atividade 05, o app ganhou navegação entre telas, React Native Paper e favoritos salvos no celular com AsyncStorage.

## Funcionalidades

- Lista de países carregada da API quando o app abre, com indicador de carregamento
- Mensagem de erro com botão "Tentar novamente" se a requisição falhar
- Busca por nome e filtro por região (Todos, América do Sul, Américas, Europa, Ásia, África e Oceania)
- Tela de detalhes com nome nativo, capital, região, sub-região, população, área, idiomas e moedas
- Favoritos: o coração no card ou o botão na tela de detalhes salva o país
- Os favoritos ficam salvos com AsyncStorage e continuam lá depois de fechar o app
- Números formatados no padrão brasileiro (ex: 212.559.409)

## Navegação

O app usa React Navigation com dois navegadores, um dentro do outro:

- **Pilha (native stack)** por fora, com duas telas: `Inicio` e `Detalhes`
- **Abas (bottom tabs)** dentro de `Inicio`, com as abas `Países` e `Favoritos`

Ao tocar em um país, em qualquer uma das abas, a tela `Detalhes` abre por cima e recebe o país pelos parâmetros da rota.

## Tecnologias

- React Native e Expo (SDK 58)
- JavaScript com componentes funcionais e Hooks
- React Navigation (native stack e bottom tabs)
- React Native Paper (tema, Card, Searchbar, Chip, List, Button)
- AsyncStorage para salvar os favoritos
- Context API para compartilhar os favoritos entre as telas
- `fetch` para consumir a API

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
│   ├── context/
│   │   └── FavoritosContext.js    # favoritos + AsyncStorage
│   ├── screens/
│   │   ├── ListaScreen.js         # lista, busca e filtros
│   │   ├── DetalhesScreen.js      # detalhes do país
│   │   └── FavoritosScreen.js     # países favoritados
│   ├── services/
│   │   └── api.js                 # chamada à API
│   └── utils/
│       └── formatar.js            # formatação de números e regiões
├── index.js
├── app.json
└── package.json
```

## Como executar

Pré-requisitos: Node.js (versão LTS) no computador e o app **Expo Go** no celular.

```bash
git clone https://github.com/jvsantino/paises-app.git
cd paises-app
npm install
npx expo start
```

Escaneie o QR Code com o Expo Go (Android) ou com a câmera do iPhone, com o celular e o computador na mesma Wi-Fi. Se não conectar, use `npx expo start --tunnel ngrok` (antes, rode `npm install --no-save @expo/ngrok`).

## Autor

João Victor Santino
