import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
} from 'react-native';

// Endpoint da APICountries que retorna a lista de todos os países
const URL_API = 'https://www.apicountries.com/countries';

export default function App() {
  // Estados da tela
  const [paises, setPaises] = useState([]); // lista de países
  const [carregando, setCarregando] = useState(true); // controla o ActivityIndicator
  const [erro, setErro] = useState(''); // mensagem de erro, se houver

  // useEffect com [] roda uma única vez, quando o app abre
  useEffect(() => {
    async function buscarPaises() {
      try {
        const resposta = await fetch(URL_API);

        // fetch só cai no catch em falha de rede, então checamos o status HTTP aqui
        if (!resposta.ok) {
          throw new Error('Erro HTTP ' + resposta.status);
        }

        const dados = await resposta.json();

        // A API devolve um array, pegamos só os 30 primeiros países
        setPaises(dados.slice(0, 30));
      } catch (e) {
        setErro('Não foi possível carregar os países. Verifique sua conexão e tente novamente.');
      } finally {
        // Dando certo ou errado, o carregamento termina
        setCarregando(false);
      }
    }

    buscarPaises();
  }, []);

  // Como cada país aparece na lista
  function renderizarPais({ item }) {
    return (
      <View style={styles.card}>
        <Image
          source={{ uri: item.flags?.png }}
          style={styles.bandeira}
          resizeMode="contain"
        />

        <View style={styles.info}>
          <Text style={styles.nome}>{item.name}</Text>
          <Text style={styles.texto}>Capital: {item.capital || 'Não informada'}</Text>
          <Text style={styles.texto}>Região: {item.region}</Text>
          <Text style={styles.texto}>
            População: {item.population.toLocaleString('pt-BR')}
          </Text>
        </View>
      </View>
    );
  }

  // Tela de carregamento
  if (carregando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color="#1e6091" />
        <Text style={styles.texto}>Carregando países...</Text>
      </View>
    );
  }

  // Tela de erro
  if (erro) {
    return (
      <View style={styles.centro}>
        <Text style={styles.erro}>{erro}</Text>
      </View>
    );
  }

  // Tela principal com a lista
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Países do Mundo</Text>

      <FlatList
        data={paises}
        keyExtractor={(item) => item.alpha3Code}
        renderItem={renderizarPais}
        contentContainerStyle={styles.lista}
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f4f7',
    paddingTop: 50,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
    color: '#1e3a5f',
  },
  lista: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    elevation: 2, // sombra no Android
    shadowColor: '#000', // sombra no iOS
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  bandeira: {
    width: 80,
    height: 54,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  nome: {
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#1e3a5f',
  },
  texto: {
    fontSize: 14,
    color: '#333',
  },
  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#f2f4f7',
  },
  erro: {
    fontSize: 16,
    color: '#c0392b',
    textAlign: 'center',
  },
});