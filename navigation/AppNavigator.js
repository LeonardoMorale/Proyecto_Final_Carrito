import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import TeamScreen from '../screens/TeamScreen';
import DescriptionScreen from '../screens/DescriptionScreen';
import MaterialScreen from '../screens/MaterialScreen';
import FunctioningScreen from '../screens/FunctioningScreen';
import GalleryScreen from '../screens/GalleryScreen';
import ConclusionScreen from '../screens/ConclusionScreen';
import ContactScreen from '../screens/ContactScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: { backgroundColor: '#0a0a1a' },
        headerTintColor: '#00d4ff',
        headerTitleStyle: { fontWeight: 'bold', fontSize: 16 },
        contentStyle: { backgroundColor: '#0a0a1a' },
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Team" component={TeamScreen} options={{ title: 'Equipo de Trabajo' }} />
      <Stack.Screen name="Description" component={DescriptionScreen} options={{ title: 'Descripción del Proyecto' }} />
      <Stack.Screen name="Material" component={MaterialScreen} options={{ title: 'Componentes' }} />
      <Stack.Screen name="Functioning" component={FunctioningScreen} options={{ title: 'Funcionamiento' }} />
      <Stack.Screen name="Gallery" component={GalleryScreen} options={{ title: 'Galería' }} />
      <Stack.Screen name="Conclusion" component={ConclusionScreen} options={{ title: 'Conclusiones' }} />
      <Stack.Screen name="Contact" component={ContactScreen} options={{ title: 'Créditos' }} />
    </Stack.Navigator>
  );
}
