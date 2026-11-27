import { FlatList, StyleSheet, View } from 'react-native';
import { Icon, Text } from 'react-native-paper';

import PaisCard from '../components/PaisCard';
import { useFavoritos } from '../context/FavoritosContext';

export default function FavoritosScreen({ navigation }) {
  // Os favoritos vêm do contexto, que já leu o AsyncStorage quando o app abriu
  const { favoritos } = useFavoritos();

  if (favoritos.length === 0) {
    return (
      <View style={styles.centro}>
        <Icon source="heart-outline" size={56} />
        <Text variant="titleMedium" style={styles.mensagem}>
          Nenhum favorito ainda
        </Text>
        <Text style={styles.mensagem}>
          Toque no coração de um país para salvar ele aqui. Os favoritos continuam
          salvos mesmo depois de fechar o app.
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={favoritos}
      keyExtractor={(item) => item.alpha3Code}
      renderItem={({ item }) => (
        <PaisCard
          pais={item}
          onPress={() => navigation.navigate('Detalhes', { pais: item })}
        />
      )}
      contentContainerStyle={styles.lista}
    />
  );
}

const styles = StyleSheet.create({
  lista: {
    padding: 12,
  },
  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  mensagem: {
    textAlign: 'center',
    marginTop: 12,
  },
});
