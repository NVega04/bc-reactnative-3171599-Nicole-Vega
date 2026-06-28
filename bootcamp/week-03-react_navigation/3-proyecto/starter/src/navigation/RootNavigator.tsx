// src/navigation/RootNavigator.tsx
// Configura la estructura completa de navegación de Construimos SAS:
//   Tab Navigator (raíz)
//     └── Home tab  → HomeStack (Stack Navigator anidado)
//           ├── HomeList  (lista de proyectos de construcción)
//           └── HomeDetail (detalle de un proyecto con params)
//     └── Favorites tab → FavoritesScreen (proyectos destacados)

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { DetailScreen } from '../screens/DetailScreen';
import { FavoritesScreen } from '../screens/FavoritesScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { COLORS } from '../theme';
import type { HomeStackParamList, RootTabParamList } from './types';

// ============================================
// STACK INTERNO — para la pestaña Home (Proyectos)
// ============================================

const HomeStack = createNativeStackNavigator<HomeStackParamList>();

/**
 * Navigator que gestiona la navegación dentro de la pestaña Proyectos.
 * La lista de proyectos es la pantalla inicial y desde ella se accede
 * al detalle de cada obra pasando los parámetros del proyecto seleccionado.
 */
function HomeStackNavigator(): React.JSX.Element {
  return (
    <HomeStack.Navigator
      screenOptions={{
        // Estilo del header para todas las pantallas del stack de proyectos
        headerStyle: { backgroundColor: COLORS.surface },
        headerTintColor: COLORS.accent,
        headerTitleStyle: { fontWeight: '700' },
      }}
    >
      {/* Pantalla inicial del Stack — lista de proyectos de Construimos SAS */}
      <HomeStack.Screen
        name="HomeList"
        component={HomeScreen}
        options={{ title: 'Construimos SAS' }}
      />
      {/* Pantalla de detalle — recibe params del proyecto y muestra el nombre dinámicamente */}
      <HomeStack.Screen
        name="HomeDetail"
        component={DetailScreen}
        options={({ route }) => ({ title: route.params.name })}
      />
    </HomeStack.Navigator>
  );
}

// ============================================
// TAB NAVIGATOR — raíz de la app
// ============================================

const Tab = createBottomTabNavigator<RootTabParamList>();

/**
 * Navigator raíz que contiene las pestañas principales:
 * - Proyectos: navegación Stack para explorar el portafolio de obras
 * - Destacados: acceso rápido a los proyectos emblemáticos
 */
export function RootNavigator(): React.JSX.Element {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        // Íconos del Tab Bar — representan las secciones de la app
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === 'Home') {
            // Ícono de edificio/empresa para la lista de proyectos
            iconName = focused ? 'business' : 'business-outline';
          } else {
            // Ícono de estrella para proyectos destacados
            iconName = focused ? 'star' : 'star-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        // Color del ícono/texto activo — ámbar, color de construcción
        tabBarActiveTintColor: COLORS.accent,
        tabBarInactiveTintColor: COLORS.textSecondary,
        // Ocultar el header del Tab porque cada Stack ya tiene el suyo
        headerShown: false,
        // Fondo oscuro del tab bar
        tabBarStyle: { backgroundColor: COLORS.surface },
      })}
    >
      {/* Pestaña de proyectos — usa el Stack interno para navegar lista → detalle */}
      <Tab.Screen
        name="Home"
        component={HomeStackNavigator}
        options={{ tabBarLabel: 'Proyectos' }}
      />
      {/* Pestaña de destacados — acceso directo a los proyectos emblemáticos */}
      <Tab.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{ tabBarLabel: 'Destacados' }}
      />
    </Tab.Navigator>
  );
}
