import { Image, StyleSheet, View } from 'react-native';
import { Card, IconButton, Text } from 'react-native-paper';

import { useFavoritos } from '../context/FavoritosContext';
import { formatarNumero } from '../utils/formatar';

// Card de um país, usado na lista e na tela de favoritos
export default function PaisCard({ pais, onPress }) {
  const { ehFavorito, alternarFavorito } = useFavoritos();
  const favorito = ehFavorito(pais.alpha3Code);

  return (
    <Card style={styles.card} onPress={onPress}>
      <View style={styles.linha}>
        <Image
          source={{ uri: pais.flags?.png }}
          style={styles.bandeira}
          resizeMode="contain"
        />

        <View style={styles.info}>
          <Text variant="titleMedium">{pais.name}</Text>
          <Text variant="bodyMedium">Capital: {pais.capital || 'Não informada'}</Text>
          <Text variant="bodySmall">População: {formatarNumero(pais.population)}</Text>
        </View>

        <IconButton
          icon={favorito ? 'heart' : 'heart-outline'}
          iconColor={favorito ? '#c0392b' : undefined}
          accessibilityLabel={favorito ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
          onPress={() => alternarFavorito(pais)}
        />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 10,
  },
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingLeft: 12,
  },
  bandeira: {
    width: 64,
    height: 43,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
});
