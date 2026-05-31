import React from 'react';
import {View,Text,StyleSheet,SafeAreaView} from 'react-native';
import {useRouter} from 'expo-router';


export default function AuthScreen() {
    const router = useRouter();
    return (
      <SafeAreaView style={styles.container}>
      
      </SafeAreaView>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});