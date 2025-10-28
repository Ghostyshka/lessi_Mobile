export const palette = {
  primaryAccent: '#386fd6ff',
  secondaryAccent: '#4A90E2',
  tabsBackground: '#0a4234ff',

  primaryBackground: '#14565fff',
  secondaryBackground: '#093541ff',
  backgroundLight: '#fff',
  divider: '#111827',
  matchEventBackground: '#20EF86',
  successGreen: '#23BF57',
  border: '#1F2937',
  borderMuted: '#6B7280',
  textPrimary: '#FFFFFF',
  textSecondary: '#B4BDC6',
  textMuted: '#6B7280',
  textLink: '#0078FF',
  matchMutedText: '#858F9A',
  textBlack: '#15202B',
  error: '#EF4444',
  red: '#ff0000ff',

  badgeBackground: '#00AEFF',
  overlayPrimary: 'rgba(253, 80, 0, 0.25)',
  overlayPrimaryLight: 'rgba(253, 80, 0, 0.15)',

  backgroundInput: '#253341',
  cardBackground: '#1F2937',
  borderColor: '#374151',
  borderForMain: '#253341',

  logoCircle: '#15202B',

  buttonBackground: '#3A221C',
  teamHomeColor: '#E31837',
  teamAwayColor: '#006D77',

  picksBotomModalBackground: '#15202B',

  newsLeagueBackground: '#FFD600',
  labelBackground: '#FFD200',

  oddsCardHeaderBackground: '#1D2A36',
  extraOddsCardBackground: '#B6B7BB',
} as const;

export type Palette = typeof palette;
