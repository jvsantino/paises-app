import { Image, ScrollView, StyleSheet, View } from 'react-native';
import { Button, Card, Divider, List } from 'react-native-paper';

import { useFavoritos } from '../context/FavoritosContext';
import { formatarNumero, juntarNomes, traduzirRegiao } from '../utils/formatar';

export default function DetalhesScreen({ route, navigation }) {
  // O país chega pela rota, enviado pela tela anterior no navigate
  const { pais } = route.params;
  const { ehFavorito, alternarFavorito } = useFavoritos();
  const favorito = ehFavorito(pais.alpha3Code);

  // Informações mostradas na lista de detalhes
  const informacoes = [
    { titulo: 'Nome nativo', valor: pais.nativeName, icone: 'translate' },
    { titulo: 'Capital', valor: pais.capital, icone: 'city' },
    { titulo: 'Região', valor: traduzirRegiao(pais.region), icone: 'earth' },
    { titulo: 'Sub-região', valor: pais.subregion, icone: 'map-marker' },
    { titulo: 'População', valor: formatarNumero(pais.population), icone: 'account-group' },
    {
      titulo: 'Área',
      valor: pais.area ? formatarNumero(pais.area) + ' km²' : null,
      icone: 'ruler-square',
    },
    { titulo: 'Idiomas', valor: juntarNomes(pais.languages), icone: 'chat' },
    { titulo: 'Moedas', valor: juntarNomes(pais.currencies), icone: 'cash' },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={{ uri: pais.flags?.png }}
        style={styles.bandeira}
        resizeMode="contain"
      />

      <Button
        mode={favorito ? 'outlined' : 'contained'}
        icon={favorito ? 'heart-off' : 'heart'}
        onPress={() => alternarFavorito(pais)}
        style={styles.botao}
      >
        {favorito ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
      </Button>

      {/* Abre o formulário de cadastro de viagem já com este país */}
      <Button
        mode="contained-tonal"
        icon="airplane"
        onPress={() => navigation.navigate('ViagemForm', { pais })}
        style={styles.botao}
      >
        Registrar viagem
      </Button>

      <Card>
        {informacoes.map((info, indice) => (
          <View key={info.titulo}>
            {indice > 0 && <Divider />}
            <List.Item
              title={info.titulo}
              description={info.valor || 'Não informado'}
              descriptionNumberOfLines={3}
              left={(props) => <List.Icon {...props} icon={info.icone} />}
            />
          </View>
        ))}
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  bandeira: {
    width: '100%',
    height: 180,
    marginBottom: 16,
  },
  botao: {
    marginBottom: 16,
  },
});
