import { useState } from 'react';
import { Image, ScrollView, StyleSheet, View } from 'react-native';
import { Button, HelperText, IconButton, Text, TextInput } from 'react-native-paper';

import { atualizarViagem, criarViagem } from '../services/viagensApi';
import { converterParaIso, formatarData, mascaraData } from '../utils/formatar';

export default function ViagemFormScreen({ route, navigation }) {
  // Se veio "viagem", é edição. Se veio "pais", é um cadastro novo.
  const { viagem, pais } = route.params;
  const editando = Boolean(viagem);

  // Dados do país: na edição vêm da viagem salva, no cadastro vêm da APICountries
  const nomePais = editando ? viagem.pais : pais.name;
  const codigoPais = editando ? viagem.codigoPais : pais.alpha3Code;
  const bandeira = editando ? viagem.bandeira : pais.flags?.png;

  // Campos do formulário (na edição, já começam preenchidos)
  const [data, setData] = useState(editando ? formatarData(viagem.dataViagem) : '');
  const [nota, setNota] = useState(editando ? viagem.nota : 0);
  const [comentario, setComentario] = useState(editando ? viagem.comentario : '');
  const [erro, setErro] = useState('');
  const [salvando, setSalvando] = useState(false);

  async function salvar() {
    // Validação no app, antes de enviar para a API
    const dataIso = converterParaIso(data);
    if (!dataIso) {
      setErro('Digite uma data válida no formato DD/MM/AAAA.');
      return;
    }
    if (nota < 1) {
      setErro('Escolha uma nota de 1 a 5 estrelas.');
      return;
    }

    const dados = {
      pais: nomePais,
      codigoPais,
      bandeira,
      dataViagem: dataIso,
      nota,
      comentario,
    };

    setErro('');
    setSalvando(true);

    try {
      if (editando) {
        await atualizarViagem(viagem._id, dados);
        navigation.goBack(); // volta para a aba Viagens
      } else {
        await criarViagem(dados);
        // Volta para as abas e abre a aba Viagens, onde a nova viagem aparece
        navigation.popTo('Inicio', { screen: 'Viagens' });
      }
    } catch (e) {
      setErro(e.message);
      setSalvando(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <View style={styles.cabecalho}>
        <Image source={{ uri: bandeira }} style={styles.bandeira} resizeMode="contain" />
        <Text variant="headlineSmall" style={styles.nomePais}>
          {nomePais}
        </Text>
      </View>

      <TextInput
        label="Data da viagem"
        placeholder="DD/MM/AAAA"
        mode="outlined"
        keyboardType="numeric"
        value={data}
        onChangeText={(texto) => setData(mascaraData(texto))}
        maxLength={10}
        left={<TextInput.Icon icon="calendar" />}
      />

      <Text variant="titleMedium" style={styles.rotulo}>
        Nota
      </Text>
      <View style={styles.estrelas}>
        {[1, 2, 3, 4, 5].map((n) => (
          <IconButton
            key={n}
            icon={n <= nota ? 'star' : 'star-outline'}
            iconColor="#f5a623"
            size={36}
            accessibilityLabel={`Nota ${n}`}
            onPress={() => setNota(n)}
          />
        ))}
      </View>

      <TextInput
        label="Comentário (opcional)"
        placeholder="Como foi a viagem?"
        mode="outlined"
        multiline
        numberOfLines={4}
        maxLength={500}
        value={comentario}
        onChangeText={setComentario}
      />
      <HelperText type="info">{comentario.length}/500</HelperText>

      <HelperText type="error" visible={erro !== ''}>
        {erro}
      </HelperText>

      <Button
        mode="contained"
        icon="content-save"
        onPress={salvar}
        loading={salvando}
        disabled={salvando}
      >
        {editando ? 'Salvar alterações' : 'Cadastrar viagem'}
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  cabecalho: {
    alignItems: 'center',
    marginBottom: 16,
  },
  bandeira: {
    width: 120,
    height: 80,
  },
  nomePais: {
    marginTop: 8,
    textAlign: 'center',
  },
  rotulo: {
    marginTop: 16,
  },
  estrelas: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 8,
  },
});
