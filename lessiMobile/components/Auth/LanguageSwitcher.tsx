import React from 'react';
import { TouchableOpacity, Text, StyleSheet, Platform } from 'react-native';

type Lang = 'en' | 'ua';

type LanguageSwitcherProps = {
  lang: Lang;
  onToggle: () => void;
};

export default function LanguageSwitcher({ lang, onToggle }: LanguageSwitcherProps) {
  const langText = lang === 'en' ? '🇬🇧 EN' : '🇺🇦 UA';
  
  return (
    <TouchableOpacity style={styles.langButton} onPress={onToggle}>
      <Text style={styles.langButtonText}>
        {langText}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  langButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#10AAD5',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    zIndex: 2000,
  },
  langButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
});
