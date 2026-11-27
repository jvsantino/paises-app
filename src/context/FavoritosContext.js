import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Chave usada para salvar os favoritos no armazenamento do celular
const CHAVE_FAVORITOS = '@paises-app:favoritos';

const FavoritosContext = createContext();

// O Provider deixa os favoritos disponíveis para qualquer tela do app
export function FavoritosProvider({ children }) {
  const [favoritos, setFavoritos] = useState([]);
  const [carregado, setCarregado] = useState(false);

  // 1. Quando o app abre, lê os favoritos salvos no AsyncStorage
  useEffect(() => {
    async function carregarFavoritos() {
      try {
        const salvos = await AsyncStorage.getItem(CHAVE_FAVORITOS);
        if (salvos) {
          setFavoritos(JSON.parse(salvos)); // o AsyncStorage só guarda texto
        }
      } catch (e) {
        console.log('Erro ao carregar favoritos:', e);
      } finally {
        setCarregado(true);
      }
    }

    carregarFavoritos();
  }, []);

  // 2. Sempre que a lista mudar, salva de novo no AsyncStorage
  useEffect(() => {
    // Espera a leitura terminar, senão a lista vazia do início apagaria o que estava salvo
    if (!carregado) {
      return;
    }

    AsyncStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(favoritos)).catch((e) =>
      console.log('Erro ao salvar favoritos:', e)
    );
  }, [favoritos, carregado]);

  function ehFavorito(codigo) {
    return favoritos.some((pais) => pais.alpha3Code === codigo);
  }

  // Se o país já é favorito, remove. Se não é, adiciona.
  function alternarFavorito(pais) {
    setFavoritos((atuais) => {
      const jaExiste = atuais.some((item) => item.alpha3Code === pais.alpha3Code);

      if (jaExiste) {
        return atuais.filter((item) => item.alpha3Code !== pais.alpha3Code);
      }
      return [...atuais, pais];
    });
  }

  return (
    <FavoritosContext.Provider value={{ favoritos, ehFavorito, alternarFavorito }}>
      {children}
    </FavoritosContext.Provider>
  );
}

// Hook para as telas usarem os favoritos sem repetir código
export function useFavoritos() {
  return useContext(FavoritosContext);
}
