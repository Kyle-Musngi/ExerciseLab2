import React from 'react';
import { View, Text, Button, StyleSheet, Image, ScrollView } from 'react-native';

export default function HomeScreen({ navigation, route }) {
  const { user } = route.params;

  return (
    <ScrollView>
      <View style={styles.container}>
        <Image
          source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
          style={styles.logo}
        />
        <Text style={styles.welcome}>Welcome, {user} 🎉</Text>
        <Button title="Go Back to Login" onPress={() => navigation.goBack()} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  logo: { width: 100, height: 100, marginBottom: 20 },
  welcome: { fontSize: 22, marginBottom: 20 }
});
