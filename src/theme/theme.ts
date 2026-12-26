import { typography } from './defaults/typography';
import { colors } from './defaults/colors';

export type ThemeMode = 'light' | 'dark';

const lightSurface = {
  page: '#FFFFFF',
  card: '#FFFFFF',
  cardMuted: '#F7F9F9',
  hoverRow: 'rgba(15, 20, 25, 0.03)',
  border: '#EFF3F4',
  borderStrong: '#CFD9DE',
  textPrimary: '#0F1419',
  textSecondary: '#536471',
  textMuted: '#536471',
  accent: '#005CA9',
  accentHover: '#004B8D',
  headerBg: 'rgba(255, 255, 255, 0.85)',
  badgeBg: '#EFF3F4',
  badgeText: '#0F1419',
  badgeBorder: '#CFD9DE',
  footerBg: '#FFFFFF',
  footerText: '#536471',
  menuBg: 'transparent',
  menuDropdownBg: '#FFFFFF',
  shadow: '0 0 15px rgba(101, 119, 134, 0.2), 0 0 3px 1px rgba(101, 119, 134, 0.15)',
};

const darkSurface = {
  page: '#000000',
  card: '#000000',
  cardMuted: '#16181C',
  hoverRow: 'rgba(255, 255, 255, 0.03)',
  border: '#2F3336',
  borderStrong: '#536471',
  textPrimary: '#E7E9EA',
  textSecondary: '#71767B',
  textMuted: '#71767B',
  accent: '#1D9BF0',
  accentHover: '#1A8CD8',
  headerBg: 'rgba(0, 0, 0, 0.65)',
  badgeBg: '#16181C',
  badgeText: '#E7E9EA',
  badgeBorder: '#2F3336',
  footerBg: '#000000',
  footerText: '#71767B',
  menuBg: 'transparent',
  menuDropdownBg: '#000000',
  shadow: '0 0 15px rgba(255, 255, 255, 0.16), 0 0 3px 1px rgba(255, 255, 255, 0.12)',
};

export const lightTheme = {
  mode: 'light' as ThemeMode,
  typography,
  colors,
  surface: lightSurface,
};

export const darkTheme = {
  mode: 'dark' as ThemeMode,
  typography,
  colors,
  surface: darkSurface,
};

export type Theme = typeof lightTheme;
export type ThemeTypographyVariants = keyof typeof typography.variants;

export default lightTheme;
