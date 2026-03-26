export const Colors = {
  // Backgrounds
  bgBlack: '#0A0A0A',
  bgDark: '#111111',
  bgCard: '#1A1A1A',
  bgCardAlt: '#222222',

  // Neon Green (primária)
  neonGreen: '#39FF14',
  neonGreenDim: '#2ACC10',
  neonGreenSoft: 'rgba(57, 255, 20, 0.15)',
  neonGreenGlow: 'rgba(57, 255, 20, 0.4)',

  // Neon Red (urgência / countdown)
  neonRed: '#FF2D55',
  neonRedSoft: 'rgba(255, 45, 85, 0.15)',

  // Neon Yellow (prêmios)
  neonYellow: '#FFD60A',
  neonYellowSoft: 'rgba(255, 214, 10, 0.15)',

  // Texto
  textWhite: '#FFFFFF',
  textGray: '#AAAAAA',
  textDark: '#555555',

  // Borders
  borderGreen: 'rgba(57, 255, 20, 0.5)',
  borderGray: 'rgba(255, 255, 255, 0.1)',
};

export const Fonts = {
  regular: 'System',
  bold: 'System',
  sizes: {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 18,
    xl: 22,
    xxl: 28,
    xxxl: 36,
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
};

export const Shadows = {
  neonGreen: {
    shadowColor: Colors.neonGreen,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 10,
  },
  neonRed: {
    shadowColor: Colors.neonRed,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 10,
  },
};
