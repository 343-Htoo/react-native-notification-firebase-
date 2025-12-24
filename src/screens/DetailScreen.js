import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const DetailScreen = ({ route, navigation }) => {
  /* Get the params */
const { itemId, otherParam = "No extra data" } = route.params || {};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Detail Screen</Text>
      
      <Text>Item ID: {itemId}</Text>
      <Text>Message: {otherParam}</Text>
      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 24, marginBottom: 10 }
});

export default DetailScreen;