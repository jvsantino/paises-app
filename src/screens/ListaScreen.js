import { useEffect, useState } from 'react';
import { FlatList, ScrollView, StyleSheet, View } from 'react-native';
import { ActivityIndicator, Button, Chip, Searchbar, Text } from 'react-native-paper';

import PaisCard from '../components/PaisCard';
import { buscarPaises } from '../services/api';

// Filtros por região. "América do Sul" usa a sub-região, o resto usa a região.
const FILTROS = [
  { rotulo: 'Todos' },
  { rotulo: 'América do Sul', campo: 'subregion', valor: 'South America' },
  { rotulo: 'Américas', campo: 'region', valor: 'Americas' },
  { rotulo: 'Europa', campo: 'region', valor: 'Europe' },
  { rotulo: 'Ásia', campo: 'region', valor: 'Asia' },
  { rotulo: 'África', campo: 'region', valor: 'Africa' },
  { rotulo: 'Oceania', campo: 'region', valor: 'Oceania' },
];

export default function ListaScreen({ navigation }) {
  const [paises, setPaises] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [busca, setBusca] = useState('');
  const [filtro, setFiltro] = useState(FILTROS[0]);

  async function carregarPaises() {
    setCarregando(true);
    setErro('');

    try {
      const dados = await buscarPaises();
      setPaises(dados);
    } catch (e) {
      setErro('Não foi possível carregar os países. Verifique sua conexão e tente novamente.');
    } finally {
      setCarregando(false);
    }
  }

  // Busca os países uma vez, quando a tela abre
  useEffect(() => {
    carregarPaises();
  }, []);

  // Aplica o filtro de região e a busca por nome
  const paisesFiltrados = paises.filter((pais) => {
    const passaNoFiltro = !filtro.campo || pais[filtro.campo] === filtro.valor;
    const passaNaBusca = pais.name.toLowerCase().includes(busca.toLowerCase());
    return passaNoFiltro && passaNaBusca;
  });

  if (carregando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" />
        <Text style={styles.mensagem}>Carregando países...</Text>
      </View>
    );
  }

  if (erro) {
    return (
      <View style={styles.centro}>
        <Text style={[styles.mensagem, styles.erro]}>{erro}</Text>
        <Button mode="contained" icon="refresh" onPress={carregarPaises}>
          Tentar novamente
        </Button>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Buscar país (em inglês)"
        value={busca}
        onChangeText={setBusca}
        style={styles.busca}
      />

      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtros}>
          {FILTROS.map((item) => (
            <Chip
              key={item.rotulo}
              selected={filtro.rotulo === item.rotulo}
              showSelectedOverlay
              onPress={() => setFiltro(item)}
              style={styles.chip}
            >
              {item.rotulo}
            </Chip>
          ))}
        </ScrollView>
      </View>

      <Text variant="labelLarge" style={styles.contador}>
        {paisesFiltrados.length} país(es) encontrado(s)
      </Text>

      <FlatList
        data={paisesFiltrados}
        keyExtractor={(item) => item.alpha3Code}
        renderItem={({ item }) => (
          <PaisCard
            pais={item}
            onPress={() => navigation.navigate('Detalhes', { pais: item })}
          />
        )}
        contentContainerStyle={styles.lista}
        ListEmptyComponent={
          <Text style={styles.mensagem}>Nenhum país encontrado.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  busca: {
    margin: 12,
    marginBottom: 8,
  },
  filtros: {
    paddingHorizontal: 12,
  },
  chip: {
    marginRight: 8,
  },
  contador: {
    marginHorizontal: 16,
    marginVertical: 8,
  },
  lista: {
    paddingHorizontal: 12,
    paddingBottom: 16,
  },
  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  mensagem: {
    textAlign: 'center',
    marginVertical: 12,
  },
  erro: {
    color: '#c0392b',
  },
});
