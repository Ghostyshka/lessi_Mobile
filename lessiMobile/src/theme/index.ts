import {
  MD3DarkTheme as PaperDarkTheme,
  MD3LightTheme as PaperLightTheme,
} from 'react-native-paper';
import {
  DarkTheme as NavDarkTheme,
  DefaultTheme as NavLightTheme,
  Theme as NavigationTheme,
} from '@react-navigation/native';
import {palette} from './palette';

export type AppTheme = ReturnType<typeof createTheme>;

export function createTheme(mode: 'light' | 'dark') {
  const isDark = mode === 'dark';

  const paperBase = isDark ? PaperDarkTheme : PaperLightTheme;
  const navBase: NavigationTheme = isDark ? NavDarkTheme : NavLightTheme;

  const colors = {
    primaryBackground: palette.primaryBackground,
    primaryAccent: palette.primaryAccent,
    secondaryText: palette.textSecondary,
    error: palette.error,
    border: palette.border,
    divider: palette.divider,
  } as const;

  const paper = {
    ...paperBase,
    colors: {
      ...paperBase.colors,
      primary: colors.primaryAccent,
      background: colors.primaryBackground,
      surface: colors.primaryBackground,
      outline: colors.border,
      error: colors.error,
      onSurface: colors.secondaryText,
      onBackground: colors.secondaryText,
    },
    fonts: {
      ...paperBase.fonts,
      bodyLarge: {...paperBase.fonts.bodyLarge, fontFamily: 'Inter-Regular'},
      bodyMedium: {...paperBase.fonts.bodyMedium, fontFamily: 'Inter-Regular'},
      bodySmall: {...paperBase.fonts.bodySmall, fontFamily: 'Inter-Regular'},
      titleLarge: {...paperBase.fonts.titleLarge, fontFamily: 'Inter-Medium'},
      titleMedium: {...paperBase.fonts.titleMedium, fontFamily: 'Inter-Medium'},
      titleSmall: {...paperBase.fonts.titleSmall, fontFamily: 'Inter-Medium'},
      labelLarge: {...paperBase.fonts.labelLarge, fontFamily: 'Inter-Medium'},
      labelMedium: {...paperBase.fonts.labelMedium, fontFamily: 'Inter-Medium'},
      labelSmall: {...paperBase.fonts.labelSmall, fontFamily: 'Inter-Medium'},
      headlineLarge: {
        ...paperBase.fonts.headlineLarge,
        fontFamily: 'Inter-Bold',
      },
      headlineMedium: {
        ...paperBase.fonts.headlineMedium,
        fontFamily: 'Inter-Medium',
      },
      headlineSmall: {
        ...paperBase.fonts.headlineSmall,
        fontFamily: 'Inter-Medium',
      },
    },
  } as const;

  const nav = {
    ...navBase,
    colors: {
      ...navBase.colors,
      primary: colors.primaryAccent,
      background: colors.primaryBackground,
      card: colors.primaryBackground,
      text: colors.secondaryText,
      border: colors.border,
      notification: colors.primaryAccent,
    },
  } as const;

  return {mode, isDark, colors, paper, nav} as const;
}
