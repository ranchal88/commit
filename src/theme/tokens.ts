// src/theme/tokens.ts
export const colors = {
  // Base
  ink: '#000',
  black: '#000',
  inkLight: '#111',
  inkLighter: '#222',
  grayDark: '#444',
  gray: '#888',
  white: '#fff',

  // Branding
  primary: '#E53935',   // rojo más elegante para CTA (panic button)
  secondary: '#1D3557', // opcional, por si necesitas un acento distinto

  // Backgrounds
  background: '#fff',
  surface: '#F9F9F9',

  // States
  success: '#2ecc71',
  error: '#e74c3c',
  warning: '#f1c40f',
};

export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const radius = {
  sm: 6,
  md: 12,
  lg: 20,
  xl: 24,
  full: 9999,
};

export const typography = {
  fontRegular: 'OutfitRegular',
  fontMedium: 'OutfitMedium',
  fontSemiBold: 'OutfitSemiBold',
  fontBold: 'OutfitBold',

  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 20,
    xl: 24,
    xxl: 28,
    display: 32,
  },
};

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  lg: {
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 4,
  },
  xl: {
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 16,
    elevation: 8,
  },
};
