import {StyleSheet} from 'react-native';
import {spacing, shape, elevation} from './tokens';
import {palette} from './palette';

export const utils = {
  card: StyleSheet.create({
    container: {
      backgroundColor: palette.primaryBackground,
      borderRadius: shape.radiusMd,
      padding: spacing.md,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: palette.border,
      shadowColor: '#000',
      shadowOpacity: 0.2,
      shadowOffset: {width: 0, height: 2},
      shadowRadius: 6,
      elevation: elevation.medium,
    },
  }),
  divider: StyleSheet.create({
    horizontal: {
      height: StyleSheet.hairlineWidth,
      backgroundColor: palette.divider,
    },
  }),
  pressable: (pressed: boolean) => ({
    opacity: pressed ? 0.7 : 1,
  }),
};

export {spacing, shape, elevation};
