import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { palette } from '@/src/theme/palette';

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
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.content}>
        <Text style={styles.title}>
        {isDisplayName ? 'Забули ім’я користувача?' : 'Забули пароль?'}
      </Text>
      <Text style={styles.subtitle}>
        {isDisplayName
          ? 'Введіть свою електронну адресу, і ми надішлемо ваш логін.'
          : 'Введіть свою електронну адресу, і ми надішлемо посилання для відновлення пароля.'}
      </Text>

      <Text style={styles.label}>Електронна адреса</Text>
      <TextInput
        style={[styles.input, error ? { borderColor: palette.error } : null]}
        placeholder="example@mail.com"
        placeholderTextColor={palette.textMuted}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Надіслати</Text>
      </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.primaryBackground,
  },
  content: {
    paddingHorizontal: 32,
    marginTop: 40,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: palette.textPrimary,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: palette.textMuted,
    marginBottom: 24,
    textAlign: 'center',
    lineHeight: 22,
  },
  label: {
    color: palette.textSecondary,
    fontSize: 14,
    marginBottom: 8,
  },
  input: {
    backgroundColor: palette.cardBackground,
    color: palette.textPrimary,
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    borderColor: palette.border,
    borderWidth: 1,
  },
  button: {
    backgroundColor: '#14b8a6',
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  error: {
    color: palette.error,
    fontSize: 12,
    marginTop: 12,
    textAlign: 'center',
  },
});
