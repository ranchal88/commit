import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, ActivityIndicator } from 'react-native';
import { useFonts } from 'expo-font';
import RootNavigator from './navigation/RootNavigator';

export default function App() {
  const [fontsLoaded] = useFonts({
    OutfitThin: require('./assets/fonts/Outfit-Thin.ttf'),
    OutfitExtraLight: require('./assets/fonts/Outfit-ExtraLight.ttf'),
    OutfitLight: require('./assets/fonts/Outfit-Light.ttf'),
    OutfitRegular: require('./assets/fonts/Outfit-Regular.ttf'),
    OutfitMedium: require('./assets/fonts/Outfit-Medium.ttf'),
    OutfitSemiBold: require('./assets/fonts/Outfit-SemiBold.ttf'),
    OutfitBold: require('./assets/fonts/Outfit-Bold.ttf'),
    OutfitExtraBold: require('./assets/fonts/Outfit-ExtraBold.ttf'),
    OutfitBlack: require('./assets/fonts/Outfit-Black.ttf'),
  });

  if (!fontsLoaded) {
    // Pantalla simple de carga mientras se cargan las fuentes
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <>
      <StatusBar style="dark" />
      <RootNavigator />
    </>
  );
}
