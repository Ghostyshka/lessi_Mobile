import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { palette } from '@/src/theme/palette';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Home</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.primaryBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { color: palette.textPrimary, fontSize: 18 },
});
