import { StyleSheet, Pressable, Text } from 'react-native';
import { palette } from '@/src/theme/palette';

type Props = {
  label: string;
  isActive: boolean;
  onPress: () => void;
};

export default function AuthTabButton({ label, isActive, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.tabButton,
        {
          backgroundColor: isActive ? palette.overlayPrimary : 'transparent',
          borderColor: isActive ? palette.primaryAccent : palette.border,
        },
      ]}
    >
      <Text
        style={[
          styles.label,
          {
            color: isActive ? palette.textPrimary : palette.textSecondary,
          },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tabButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
    borderWidth: 1,
    minWidth: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
  },
});
