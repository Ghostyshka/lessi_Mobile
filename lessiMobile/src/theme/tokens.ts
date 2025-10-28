export const shape = {
  radiusXs: 6,
  radiusSm: 8,
  radiusMd: 12,
  radiusLg: 16,
  radiusXl: 20,
} as const;

export const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
} as const;

export const elevation = {
  none: 0,
  low: 2,
  medium: 4,
  high: 8,
} as const;

export const typography = {
  scale: {
    caption: 12,
    footnote: 13,
    subtext: 14,
    body: 16,
    title3: 18,
    title2: 20,
    title1: 24,
    headline: 28,
  },
  weight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
} as const;

export type Shape = typeof shape;
export type Spacing = typeof spacing;
export type Elevation = typeof elevation;
export type Typography = typeof typography;
