import { useEffect } from 'react';
import { Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  useFonts,
  PlayfairDisplay_400Regular,
  PlayfairDisplay_600SemiBold,
  PlayfairDisplay_700Bold,
} from '@expo-google-fonts/playfair-display';
import {
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
} from '@expo-google-fonts/plus-jakarta-sans';
import HomeScreen from './src/screens/HomeScreen';
import { colors } from './src/theme';

const Stack = createNativeStackNavigator();
const TITLE = 'SOFÍA ✦ Portafolio Creativo Artístico y Técnico';

// Equivale al <head>/<style> del HTML original (título, idioma, fondo, selección)
function useWebDocument() {
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    document.title = TITLE;
    document.documentElement.lang = 'es';
    const style = document.createElement('style');
    style.textContent = `
      html, body { margin: 0; padding: 0; background-color: ${colors.bg}; color: ${colors.ink}; overflow-x: hidden; scroll-behavior: smooth; }
      ::selection { background: ${colors.amber300}; color: #020617; }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);
}

export default function App() {
  useWebDocument();
  const [loaded] = useFonts({
    PlayfairDisplay_400Regular,
    PlayfairDisplay_600SemiBold,
    PlayfairDisplay_700Bold,
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
  });
  if (!loaded) return null;

  return (
    <NavigationContainer documentTitle={{ formatter: () => TITLE }}>
      <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
        <Stack.Screen name="Inicio" component={HomeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
