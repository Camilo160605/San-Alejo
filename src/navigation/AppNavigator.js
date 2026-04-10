import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ContenedoresScreen from '../screens/ContenedoresScreen';
import FormContenedorScreen from '../screens/FormContenedorScreen';
import DetalleContenedorScreen from '../screens/DetalleContenedorScreen';
import FormObjetoScreen from '../screens/FormObjetoScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Contenedores" component={ContenedoresScreen} />
        <Stack.Screen name="AgregarContenedor" component={FormContenedorScreen} options={{ title: 'Agregar contenedor' }} />
        <Stack.Screen name="DetalleContenedor" component={DetalleContenedorScreen} options={{ title: 'Detalle del contenedor' }} />
        <Stack.Screen name="AgregarObjeto" component={FormObjetoScreen} options={{ title: 'Agregar objeto' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}