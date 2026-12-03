import { useCallback, useState } from 'react';
import { FlatList, Image, StyleSheet, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import {
  ActivityIndicator,
  Button,
  Card,
  Dialog,
  FAB,
  Icon,
  Portal,
  Text,
} from 'react-native-paper';

import { excluirViagem, listarViagens } from '../services/viagensApi';
import { formatarData } from '../utils/formatar';

// Mostra a nota como estrelas: 3 vira ★★★☆☆
function Estrelas({ nota }) {
  return (
    <View style={styles.estrelas}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Icon key={n} source={n <= nota ? 'star' : 'star-outline'} size={18} color="#f5a623" />
      ))}
    </View>
  );
}

export default function ViagensScreen({ navigation }) {
  const [viagens, setViagens] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [atualizando, setAtualizando] = useState(false);
  const [erro, setErro] = useState('');
  const [viagemParaExcluir, setViagemParaExcluir] = useState(null);
  const [excluindo, setExcluindo] = useState(false);

  async function carregarViagens() {
    setErro('');
    try {
      const dados = await listarViagens();
      setViagens(dados);
    } catch (e) {
      setErro(e.message);
    } finally {
      setCarregando(false);
      setAtualizando(false);
    }
  }

  // Recarrega a lista toda vez que a aba aparece na tela,
  // assim uma viagem cadastrada ou editada já aparece ao voltar
  useFocusEffect(
    useCallback(() => {
      carregarViagens();
    }, [])
  );

  async function confirmarExclusao() {
    setExcluindo(true);
    try {
      await excluirViagem(viagemParaExcluir._id);
      setViagens((atuais) => atuais.filter((v) => v._id !== viagemParaExcluir._id));
      setViagemParaExcluir(null);
    } catch (e) {
      setErro(e.message);
      setViagemParaExcluir(null);
    } finally {
      setExcluindo(false);
    }
  }

  if (carregando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" />
        <Text style={styles.mensagem}>Carregando viagens...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {erro ? (
        <View style={styles.centro}>
          <Text style={[styles.mensagem, styles.erro]}>{erro}</Text>
          <Button mode="contained" icon="refresh" onPress={carregarViagens}>
            Tentar novamente
          </Button>
        </View>
      ) : (
        <FlatList
          data={viagens}
          keyExtractor={(item) => item._id}
          refreshing={atualizando}
          onRefresh={() => {
            setAtualizando(true);
            carregarViagens();
          }}
          contentContainerStyle={styles.lista}
          ListEmptyComponent={
            <View style={styles.centro}>
              <Icon source="airplane" size={56} />
              <Text variant="titleMedium" style={styles.mensagem}>
                Nenhuma viagem cadastrada
              </Text>
              <Text style={styles.mensagem}>
                Abra um país na aba Países e toque em "Registrar viagem".
              </Text>
            </View>
          }
          renderItem={({ item }) => (
            <Card style={styles.card}>
              <Card.Title
                title={item.pais}
                subtitle={formatarData(item.dataViagem)}
                left={() => (
                  <Image
                    source={{ uri: item.bandeira }}
                    style={styles.bandeira}
                    resizeMode="contain"
                  />
                )}
                leftStyle={styles.bandeiraContainer}
              />
              <Card.Content>
                <Estrelas nota={item.nota} />
                {item.comentario ? <Text>{item.comentario}</Text> : null}
              </Card.Content>
              <Card.Actions>
                <Button
                  icon="pencil"
                  onPress={() => navigation.navigate('ViagemForm', { viagem: item })}
                >
                  Editar
                </Button>
                <Button icon="delete" onPress={() => setViagemParaExcluir(item)}>
                  Excluir
                </Button>
              </Card.Actions>
            </Card>
          )}
        />
      )}

      {/* Botão flutuante: leva para a lista de países para escolher onde foi */}
      <FAB
        icon="plus"
        label="Nova viagem"
        style={styles.fab}
        onPress={() => navigation.navigate('Paises')}
      />

      {/* Janela de confirmação antes de excluir */}
      <Portal>
        <Dialog visible={viagemParaExcluir !== null} onDismiss={() => setViagemParaExcluir(null)}>
          <Dialog.Title>Excluir viagem</Dialog.Title>
          <Dialog.Content>
            <Text>
              Tem certeza que quer excluir a viagem para {viagemParaExcluir?.pais}?
            </Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setViagemParaExcluir(null)}>Cancelar</Button>
            <Button onPress={confirmarExclusao} loading={excluindo} disabled={excluindo}>
              Excluir
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  lista: {
    padding: 12,
    paddingBottom: 96, // espaço para o botão flutuante não cobrir o último card
    flexGrow: 1,
  },
  card: {
    marginBottom: 10,
  },
  bandeiraContainer: {
    width: 48,
  },
  bandeira: {
    width: 48,
    height: 32,
  },
  estrelas: {
    flexDirection: 'row',
    marginBottom: 6,
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
  },
  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  mensagem: {
    textAlign: 'center',
    marginVertical: 8,
  },
  erro: {
    color: '#c0392b',
  },
});
