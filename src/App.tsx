import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Inicio from './screens/Inicio';
import SobreMi from './screens/SobreMi';
import Habilidades from './screens/Habilidades';
import Proyectos from './screens/Proyectos';
import Contacto from './screens/Contacto';

const Tab = createBottomTabNavigator();

export default function App() {

  const [selectedSection, setSelectedSection] = React.useState("home");
  const [selectedProject, setSelectedProject] = React.useState(null);

  const navigate = (section: string) => {
    setSelectedSection(section);
    setSelectedProject(null);
  };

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
