import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type SocialIconProps = {
  icon: keyof typeof Ionicons.glyphMap;
};

function SocialIcon({ icon }: SocialIconProps) {
  return (
    <View style={styles.socialIconContainer}>
      <Ionicons name={icon} size={20} color="#333" />
    </View>
  );
}

export default function SocialIcons() {
  return (
    <View style={styles.socialIcons}>
      <SocialIcon icon="logo-facebook" />
      <SocialIcon icon="logo-google" />
      <SocialIcon icon="logo-apple" />
    </View>
  );
}

const styles = StyleSheet.create({
  socialIcons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    marginVertical: 10,
  },
  socialIconContainer: {
    borderWidth: 1.5,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
});
