import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useFonts, PlayfairDisplay_400Regular } from '@expo-google-fonts/playfair-display';
import { Inter_400Regular } from '@expo-google-fonts/inter';
import HomeScreen from './src/screens/HomeScreen';
import AboutScreen from './src/screens/AboutScreen';
import ContactScreen from './src/screens/ContactScreen';


const Stack = createNativeStackNavigator();

export default function App() {
  const [loaded] = useFonts({ PlayfairDisplay_400Regular, Inter_400Regular });
  if (!loaded) return null;

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Inicio" component={HomeScreen} />
        <Stack.Screen name="Sobre mi" component={AboutScreen} />
        <Stack.Screen name="Contacto" component={ContactScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}