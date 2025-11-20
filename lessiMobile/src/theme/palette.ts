export const palette = {
  primaryAccent: '#3AAFA9', // м'який бірюзовий — основний акцент
  secondaryAccent: '#2B7A78', // темніший бірюзовий — для кнопок і важливих елементів

  primaryBackground: '#DEF2F1', // світлий фон
  secondaryBackground: '#FEFFFF', // майже білий, чистий фон
  cardBackground: '#FFFFFF',

  textPrimary: '#17252A', // темно-сірий для контрастного тексту
  textSecondary: '#3A4A4E',
  textMuted: '#6B7280',
  textLink: '#3AAFA9',

  border: '#C8D8D8',
  borderMuted: '#E0E7E7',

  successGreen: '#23BF57',
  error: '#EF4444',

  overlayPrimary: 'rgba(58, 175, 169, 0.25)',

  buttonBackground: '#3AAFA9',
  buttonText: '#FFFFFF',
} as const;

export type Palette = typeof palette;
