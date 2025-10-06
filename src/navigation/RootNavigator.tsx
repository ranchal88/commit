import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

// Importa las pantallas
import Product from '../screens/Product';
import Home from '../screens/Home';
import Progress from '../screens/Progress';
import Community from '../screens/Community';
import Education from '../screens/Education';
import Profile from '../screens/Profile';
import PDFViewer from "../screens/PDFViewer";
import MiniExercise from '../screens/MiniExercise';
import Meditation from '../screens/Meditation';
import Chatbot from '../screens/Chatbot';



const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Tabs principales
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: 'white',
        tabBarInactiveTintColor: '#666',
        tabBarStyle: { 
          backgroundColor: '#000',
          borderTopWidth: 0,
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: any;

          if (route.name === 'Home') {
            iconName = 'home';
          } else if (route.name === 'Progress') {
            iconName = 'city';
          } else if (route.name === 'Community') {
            iconName = 'account-group';
          } else if (route.name === 'Education') {
            iconName = 'school';
          } else if (route.name === 'Profile') {
            iconName = 'account';
          }

          return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={Home} options={{ title: 'Inicio' }} />
      <Tab.Screen name="Progress" component={Progress} options={{ title: 'Progreso' }} />
      <Tab.Screen name="Community" component={Community} options={{ title: 'Comunidad' }} />
      <Tab.Screen name="Education" component={Education} options={{ title: 'Educación' }} />
      <Tab.Screen name="Profile" component={Profile} options={{ title: 'Perfil' }} />

    </Tab.Navigator>
  );
}

// Root: arranca en Product, luego pasa a MainTabs
export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Product" component={Product} />
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen name="PDFViewer" component={PDFViewer} />
        <Stack.Screen name="MiniExercise" component={MiniExercise} />
        <Stack.Screen name="Meditation" component={Meditation} />
        <Stack.Screen name="Chatbot" component={Chatbot} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
