import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

type WelcomeSectionProps = {
  title: string;
  subtitle: string;
  buttonText: string;
  onPress: () => void;
};

export default function WelcomeSection({
  title,
  subtitle,
  buttonText,
  onPress,
}: WelcomeSectionProps) {
  return (
    <View style={styles.welcomeSection}>
      <Text style={styles.welcomeTitle}>{title}</Text>
      <Text style={styles.welcomeSubtitle}>{subtitle}</Text>
      <TouchableOpacity style={styles.toggleButton} onPress={onPress}>
        <Text style={styles.toggleButtonText}>{buttonText}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  welcomeSection: {
    backgroundColor: '#14b8a6',
    padding: 20,
    paddingVertical: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
    textAlign: 'center',
    lineHeight: 30,
  },
  welcomeSubtitle: {
    fontSize: 12,
    color: '#e0f2f1',
    marginBottom: 16,
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  toggleButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 32,
    borderRadius: 10,
  },
  toggleButtonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
});
