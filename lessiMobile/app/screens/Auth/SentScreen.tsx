/* eslint-disable react/no-unescaped-entities */
import React from 'react';
import { View, Text, StyleSheet, Image, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { palette } from '@/src/theme/palette';
import AppHeader from '@/components/AppHeader';
import EmailSuccessImage from '@/assets/images/email-success.png';

const { height: screenHeight } = Dimensions.get('window');

export default function SentPage() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.statusBar} />
      <AppHeader showBackButton onPressBack={() => router.back()} />
      <View style={[styles.content, { paddingTop: screenHeight * 0.14 }]}>
        <Image source={EmailSuccessImage} style={styles.successImage} />
        <Text style={styles.title}>
          We have sent password recovery instructions to your email
        </Text>
        <Text style={styles.subtitle}>
          Didn't receive the email?{'\n'}
          Check your spam filter or{' '}
          <Text
            style={styles.resend}
            onPress={() => {
              console.log('Resend email');
            }}
          >
            resend
          </Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: palette.primaryBackground },
  statusBar: { height: 20 },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 40,
  },
  successImage: {
    width: 64,
    height: 64,
    marginBottom: 24,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: palette.textPrimary,
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 26,
  },
  subtitle: {
    fontSize: 14,
    color: palette.textMuted,
    textAlign: 'center',
    lineHeight: 20,
  },
  resend: {
    color: palette.secondaryAccent,
    fontWeight: '600',
  },
});
