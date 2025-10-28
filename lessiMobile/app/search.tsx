import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {palette} from '@/src/theme/palette';
import AppHeader from '@/components/AppHeader';
import {useRouter} from 'expo-router';

export default function SearchScreen() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <AppHeader
        title="Search"
        showBackButton
        onPressBack={() => router.back()}
      />
      <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
        <Text style={styles.text}>Search</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: palette.primaryBackground},
  text: {color: palette.textPrimary, fontSize: 18},
});
