import { View, Text, StyleSheet } from 'react-native';
import { palette } from '@/src/theme/palette';

export default function Divider() {
  return (
    <View style={styles.dividerContainer}>
      <View style={styles.dividerLine} />
      <Text style={styles.dividerText}>OR</Text>
      <View style={styles.dividerLine} />
    </View>
  );
}

const styles = StyleSheet.create({
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 25,
  },
  dividerLine: {
    flex: 1,
    height: 1.3,
    backgroundColor: palette.borderMuted,
  },
  dividerText: {
    color: palette.textSecondary,
    fontSize: 13,
    marginHorizontal: 16,
  },
});
