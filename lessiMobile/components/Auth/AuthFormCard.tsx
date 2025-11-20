import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';

type AuthFormCardProps = {
  title: string;
  showNameInput?: boolean;
  email: string;
  password: string;
  name?: string;
  onEmailChange: (text: string) => void;
  onPasswordChange: (text: string) => void;
  onNameChange?: (text: string) => void;
  onSubmit: () => void;
  showForgotPassword?: boolean;
  buttonText: string;
  orContinueText: string;
  forgotText?: string;
  socialIcons: React.ReactNode;
  roleSwitcher: React.ReactNode;
  languageSwitcher: React.ReactNode;
  emailPlaceholder: string;
  passwordPlaceholder: string;
  namePlaceholder?: string;
};

export default function AuthFormCard({
  title,
  showNameInput = false,
  email,
  password,
  name = '',
  onEmailChange,
  onPasswordChange,
  onNameChange,
  onSubmit,
  showForgotPassword = false,
  buttonText,
  orContinueText,
  forgotText,
  socialIcons,
  roleSwitcher,
  languageSwitcher,
  emailPlaceholder,
  passwordPlaceholder,
  namePlaceholder,
}: AuthFormCardProps) {
  return (
    <View style={styles.formSection}>
      {languageSwitcher}
      <Text style={styles.title}>{title}</Text>

      {roleSwitcher}

      {socialIcons}

      <Text style={styles.smallText}>{orContinueText}</Text>

      {showNameInput && namePlaceholder && (
        <TextInput
          style={styles.input}
          placeholder={namePlaceholder}
          placeholderTextColor="#94a3b8"
          value={name}
          onChangeText={onNameChange}
        />
      )}

      <TextInput
        style={styles.input}
        placeholder={emailPlaceholder}
        placeholderTextColor="#94a3b8"
        value={email}
        onChangeText={onEmailChange}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder={passwordPlaceholder}
        placeholderTextColor="#94a3b8"
        value={password}
        onChangeText={onPasswordChange}
        secureTextEntry
      />

      {showForgotPassword && forgotText && (
        <TouchableOpacity>
          <Text style={styles.forgotText}>{forgotText}</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity style={styles.button} onPress={onSubmit}>
        <Text style={styles.buttonText}>{buttonText}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  formSection: {
    padding: 18,
    paddingBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 10,
  },
  smallText: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 12,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#e8f0fe',
    borderRadius: 10,
    padding: 12,
    width: '100%',
    marginBottom: 10,
    fontSize: 14,
    color: '#000',
  },
  forgotText: {
    color: '#14b8a6',
    fontSize: 13,
    marginBottom: 15,
    marginTop: 5,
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
});
