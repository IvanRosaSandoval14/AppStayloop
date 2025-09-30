import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Importa las pantallas que creamos
import LoginScreen from './src/LoginScreen'; // Asegúrate de crear este archivo
import HomeScreen from './src/HomeScreen';   // Asegúrate de que este archivo exista

// Crea el Stack Navigator
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    // NavigationContainer debe envolver toda tu aplicación
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Login" // Establece el Login como la pantalla inicial
      >
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ headerShown: false }} // Oculta la barra de título en el login
        />
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'Hoteles Disponibles' }} // Título para la pantalla principal
        />
        {/* Aquí puedes agregar más pantallas como 'CreateHotel' o 'EditHotel' */}
      </Stack.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}