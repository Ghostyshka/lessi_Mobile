import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

import PrimaryButton from '@/components/PrimaryButton';
import { palette } from '@/src/theme/palette';
import AppHeader from '@/components/AppHeader';

export default function ForgotScreen() {
  const router = useRouter();
  const { type } = useLocalSearchParams<{
    type?: 'displayName' | 'password';
  }>();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const isDisplayName = type === 'displayName';

  const validateEmail = (value: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(value);
  };

  const handleSubmit = () => {
    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }
    setError('');
    console.log('Recovery email sent for', type, email);
    router.push('/screens/Auth/SentScreen');
  };

  return (
    <View style={styles.container}>
      <View style={styles.statusBar} />
      <AppHeader showBackButton onPressBack={() => router.back()} />

      <View style={styles.content}>
        <Text style={styles.title}>
          {isDisplayName
            ? 'Forgot your display name?'
            : 'Forgot your password?'}
        </Text>
        <Text style={styles.subtitle}>
          {isDisplayName
            ? "Enter your email address and we'll send an email that contains your LESSI display name."
            : "Enter your email address and we'll send you a link to get back into your account."}
        </Text>

        <Text style={styles.label}>Email address</Text>
        <TextInput
          style={[
            styles.input,
            error ? { borderColor: 'red', borderWidth: 1 } : null,
          ]}
          placeholder="Enter your email"
          placeholderTextColor={palette.textMuted}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}

        <PrimaryButton label="Email me" onPress={handleSubmit} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: palette.primaryBackground },
  statusBar: { height: 20 },
  content: { paddingHorizontal: 32, marginTop: 40 },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: palette.textPrimary,
    marginBottom: 8,
  },
  subtitle: { fontSize: 14, color: palette.textMuted, marginBottom: 20 },
  label: { color: palette.textPrimary, fontSize: 14, marginBottom: 8 },
  input: {
    backgroundColor: palette.cardBackground,
    color: palette.textPrimary,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  error: {
    color: 'red',
    fontSize: 12,
    marginBottom: 12,
  },
});
