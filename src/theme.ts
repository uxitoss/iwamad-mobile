// Two palettes in black / violet / white / grey.
// glow: the soft violet light at the top of every screen.
// gradient: the violet used on buttons and highlighted cards.
export const darkColors = {
  background: '#0C0A12',
  glow: '#2A1B5E',
  surface: 'rgba(255, 255, 255, 0.05)',
  surfaceStrong: 'rgba(255, 255, 255, 0.09)',
  // solid card colour: swipe actions sit behind it, so it must not be see-through
  card: '#17131F',
  cardPressed: '#231D31',
  border: 'rgba(255, 255, 255, 0.09)',
  pressed: 'rgba(255, 255, 255, 0.12)',
  primary: '#8B6CFF',
  gradient: ['#6E4BFF', '#4B2FD6'] as [string, string],
  onPrimary: '#FFFFFF',
  onPrimaryMuted: '#DCD3FF',
  chip: 'rgba(255, 255, 255, 0.16)',
  text: '#F4F2FA',
  muted: '#9C98AC',
  accent: '#B9A7FF',
  accentSoft: 'rgba(124, 92, 255, 0.2)',
  disabled: '#3A3648',
};

export type Colors = typeof darkColors;

export const lightColors: Colors = {
  background: '#F5F4F9',
  glow: '#DDD3FF',
  surface: '#FFFFFF',
  surfaceStrong: '#F0EEF6',
  card: '#FFFFFF',
  cardPressed: '#ECE7FF',
  border: '#E5E2EE',
  pressed: '#ECE7FF',
  primary: '#5B3DF5',
  gradient: ['#6E4BFF', '#4B2FD6'],
  onPrimary: '#FFFFFF',
  onPrimaryMuted: '#E3DCFF',
  chip: 'rgba(255, 255, 255, 0.2)',
  text: '#15121E',
  muted: '#6B6779',
  accent: '#5B3DF5',
  accentSoft: '#ECE7FF',
  disabled: '#C9C5D6',
};

export const radius = {
  card: 24,
  pill: 999,
};
