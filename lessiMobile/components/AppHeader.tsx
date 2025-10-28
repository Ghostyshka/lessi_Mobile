import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { palette } from '@/src/theme/palette';
import Logo from '@/assets/logos/Logo_Lessi_Light.png';
import { ArrowLeft } from 'lucide-react-native';

type Props = {
  title?: string;
  showBackButton?: boolean;
  onPressBack?: () => void;
  onPressSearch?: () => void;
  showLogoText?: boolean;
  showBrand?: boolean;
};

export default function AppHeader({
  showBackButton = false,
  onPressBack,
  showLogoText = true,
}: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{
        backgroundColor: palette.primaryBackground,
        paddingTop: insets.top,
      }}
    >
      <View style={styles.container}>
        {showBackButton ? (
          <Pressable onPress={onPressBack} style={styles.backButton}>
            <ArrowLeft size={24} color={palette.textPrimary} />
          </Pressable>
        ) : (
          <View style={styles.sideContainer} />
        )}
        <View style={styles.logoContainer}>
          <Image source={Logo} style={styles.logo} />
          {showLogoText && <Text style={styles.logoText}>LESSI</Text>}
        </View>
        <View style={styles.sideContainer} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 20,
  },
  backButton: { padding: 8 },
  logoContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  logo: { width: 40, height: 40, resizeMode: 'contain' },
  logoText: {
    color: palette.textPrimary,
    fontSize: 20,
    fontWeight: '800',
    fontFamily: 'fantasy',
  },
  sideContainer: { width: 40 },
});
