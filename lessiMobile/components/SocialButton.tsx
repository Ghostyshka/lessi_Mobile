import React from 'react';
import { Image, StyleSheet, ImageSourcePropType } from 'react-native';
import { Button } from 'react-native-paper';
import { palette } from '@/src/theme/palette';

type Props = {
  label: string;
  icon: ImageSourcePropType;
  onPress: () => void;
};

export default function SocialButton({ label, icon, onPress }: Props) {
  return (
    <Button
      mode="outlined"
      style={styles.socialButton}
      onPress={onPress}
      textColor={palette.textPrimary}
      icon={() => (
        <Image
          source={icon}
          style={{ width: 20, height: 20, resizeMode: 'contain' }}
        />
      )}
      contentStyle={{ height: 48, paddingHorizontal: 12 }}
    >
      {label}
    </Button>
  );
}

const styles = StyleSheet.create({
  socialButton: {
    borderColor: palette.borderMuted,
    borderRadius: 6,
    marginBottom: 15,
  },
});
