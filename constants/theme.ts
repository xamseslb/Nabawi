export const Colors = {
  // Brand colors matching the new reference
  primary: '#C5904D', // Gold/Amber from the header text
  primaryDark: '#8B5A2B', 
  
  // Backgrounds
  background: '#FDF6ED', // Light cream background
  cardBg: '#FFFFFF', // White cards
  
  // Text
  textDark: '#3A2E24', // Deep warm brown for main text instead of harsh black
  textMuted: '#8C7A6B', // Muted brown/grey for secondary text
  textLight: '#FFFFFF', 
  
  // Scaffolding/UI
  border: '#E8DED1',
  overlay: 'rgba(0, 0, 0, 0.4)',
  
  // Specific styling
  quoteBg: 'rgba(197, 144, 77, 0.1)', // Very light amber for quote box
};

export const Typography = {
  fontFamily: {
    regular: 'Inter_400Regular',
    medium: 'Inter_500Medium',
    semibold: 'Inter_600SemiBold',
    bold: 'Inter_600SemiBold',
    serif: 'Cinzel_700Bold', 
    serifRegular: 'Cinzel_400Regular',
  },
  arabic: 'System',
};

export const FontSizes = {
  h1: 36, // Large NABAWĪ header
  h2: 20, // Card titles
  h3: 16, // Subtitles
  body: 14,
  caption: 12,
  micro: 10,
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const Shadows = {
  sm: {
    shadowColor: '#8B5A2B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#8B5A2B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
};
