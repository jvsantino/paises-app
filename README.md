# Países do Mundo

Aplicativo simples em React Native com Expo que consome a API pública **APICountries** e mostra uma lista de países com bandeira, nome, capital, região e população.

Projeto feito para uma atividade acadêmica do curso de Análise e Desenvolvimento de Sistemas.

## Funcionalidades

- Busca os países automaticamente quando o app abre
- Mostra um indicador de carregamento enquanto os dados chegam
- Exibe uma mensagem caso a requisição dê erro
- Lista os 30 primeiros países com FlatList
- Mostra a população formatada no padrão brasileiro (ex: 40.218.234)

## Tecnologias

- React Native
- Expo (SDK 58)
- JavaScript
- Hooks (`useState` e `useEffect`)
- `fetch` para consumir a API

## API utilizada

- Endpoint: `https://www.apicountries.com/countries`
- Propriedades usadas: `name`, `capital`, `region`, `population`, `flags.png` e `alpha3Code` (como chave da lista)

Observação: esse endereço redireciona para `https://countries.dev/countries`. O `fetch` segue o redirecionamento sozinho, então não precisa mudar nada no código.

## Como executar

Pré-requisitos: Node.js (versão LTS) instalado no computador e o app **Expo Go** instalado no celular.

```bash
# clonar o repositório
git clone https://github.com/jvsantino/paises-app.git
cd paises-app

# instalar as dependências
npm install

# iniciar o projeto
npx expo start
```

Depois é só escanear o QR Code que aparece no terminal com o Expo Go (Android) ou com a câmera do iPhone. O celular e o computador precisam estar na mesma rede Wi-Fi.

## Estrutura

```
paises-app/
├── App.js        # toda a lógica e a interface do app
├── index.js      # ponto de entrada criado pelo Expo
├── app.json      # configurações do Expo
├── package.json
└── assets/       # ícones e splash
```

## Autor

João Victor Santino