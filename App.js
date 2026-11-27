import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Inicio from './src/screens/Inicio';
import SobreMi from './src/screens/SobreMi';
import Habilidades from './src/screens/Habilidades';
import Proyectos from './src/screens/Proyectos';
import Contacto from './src/screens/Contacto';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: { display: 'none' },
        }}
      >
        <Tab.Screen name="Inicio" component={Inicio} />
        <Tab.Screen name="Sobre mí" component={SobreMi} />
        <Tab.Screen name="Habilidades" component={Habilidades} />
        <Tab.Screen name="Proyectos" component={Proyectos} />
        <Tab.Screen name="Contacto" component={Contacto} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}