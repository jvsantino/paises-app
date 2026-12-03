import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MD3LightTheme, PaperProvider, adaptNavigationTheme } from 'react-native-paper';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import { FavoritosProvider, useFavoritos } from './src/context/FavoritosContext';
import ListaScreen from './src/screens/ListaScreen';
import DetalhesScreen from './src/screens/DetalhesScreen';
import FavoritosScreen from './src/screens/FavoritosScreen';
import ViagensScreen from './src/screens/ViagensScreen';
import ViagemFormScreen from './src/screens/ViagemFormScreen';

// Tema do React Native Paper com as cores do app
const temaPaper = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#1e6091',
    secondaryContainer: '#d6e6f2',
  },
};

// Adapta o tema do Paper para o React Navigation, assim os dois ficam com as mesmas cores
const { LightTheme: temaNavegacao } = adaptNavigationTheme({
  reactNavigationLight: DefaultTheme,
  materialLight: temaPaper,
});

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Abas da parte de baixo: países, favoritos e viagens
function Abas() {
  const { favoritos } = useFavoritos();

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: temaPaper.colors.primary,
      }}
    >
      <Tab.Screen
        name="Paises"
        component={ListaScreen}
        options={{
          title: 'Países',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="earth" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Favoritos"
        component={FavoritosScreen}
        options={{
          title: 'Favoritos',
          // Mostra a quantidade de favoritos no ícone da aba
          tabBarBadge: favoritos.length > 0 ? favoritos.length : undefined,
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="heart" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Viagens"
        component={ViagensScreen}
        options={{
          title: 'Minhas viagens',
          tabBarLabel: 'Viagens',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="airplane" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <PaperProvider theme={temaPaper}>
      <FavoritosProvider>
        <NavigationContainer theme={temaNavegacao}>
          {/* A pilha fica por fora: as abas são a tela inicial, e detalhes e formulário abrem por cima */}
          <Stack.Navigator>
            <Stack.Screen
              name="Inicio"
              component={Abas}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Detalhes"
              component={DetalhesScreen}
              options={({ route }) => ({ title: route.params.pais.name })}
            />
            <Stack.Screen
              name="ViagemForm"
              component={ViagemFormScreen}
              options={({ route }) => ({
                title: route.params.viagem ? 'Editar viagem' : 'Nova viagem',
              })}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </FavoritosProvider>
      <StatusBar style="auto" />
    </PaperProvider>
  );
}
