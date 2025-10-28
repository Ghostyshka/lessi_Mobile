import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Search } from 'lucide-react-native';
import { palette } from '@/src/theme/palette';
import Logo from '@/assets/logos/Logo_Lessi_Light.png';

type Props = {
  title: string;
  onPressSearch?: () => void;
  showSearchButton?: boolean;
};

export default function TabsHeader({
  title,
  onPressSearch,
  showSearchButton = true,
}: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top,
        },
      ]}
    >
      <View style={styles.header}>
        <View style={styles.sideContainer}>
          <Image source={Logo} style={styles.logo} resizeMode="contain" />
        </View>
        <Text style={styles.title}>{title}</Text>
        <View style={styles.sideContainer}>
          {showSearchButton && (
            <Pressable onPress={onPressSearch}>
              <Search size={24} color={palette.textPrimary} />
            </Pressable>
          )}
        </View>
      </View>
      <View style={styles.bottomLine} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: palette.primaryBackground,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 12,
    paddingTop: 12,
  },
  sideContainer: {
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 24,
    height: 24,
  },
  title: {
    flex: 1,
    textAlign: 'center',
    color: palette.textPrimary,
    fontSize: 18,
    fontWeight: '700',
  },
  bottomLine: {
    height: 1,
    backgroundColor: palette.borderForMain,
  },
});
