import "@walletconnect/react-native-compat";

import React, { useEffect } from 'react';
import { StyleSheet, PermissionsAndroid, Platform, SafeAreaView, StatusBar } from 'react-native';

import 'react-native-gesture-handler';
import AuthProvider from "./src/context/AuthContext";
import MainNav from "./src/navigation/MainNav";

function App() {

  const requestPermission = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
        {
          title: 'Cool Photo App Camera Permission',
          message:
            'Cool Photo App needs access to your camera ' +
            'so you can take awesome pictures.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        console.log('You will receive notification');
      } else {
        console.log('Notification permission denied');
      }
    } catch (err) {
      console.warn(err);
    }
  };

  useEffect(() => {
    if (Platform.OS == 'android') {
      requestPermission()
    }
  }, []);

  return (
    <AuthProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar
          backgroundColor='#000'
          barStyle='light-content'
        />
       <MainNav />
      </SafeAreaView>
    </AuthProvider>
  );
}

export default App;