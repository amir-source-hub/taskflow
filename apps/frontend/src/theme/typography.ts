import type { ThemeOptions } from '@mui/material/styles';

export const fontFamilies = {
  sans: '"Plus Jakarta Sans", Inter, -apple-system, sans-serif',
  mono: '"JetBrains Mono", "Fira Code", monospace',
};

export const typography: ThemeOptions['typography'] = {
  fontFamily:          fontFamilies.sans,
  fontWeightLight:     400,
  fontWeightRegular:   400,
  fontWeightMedium:    500,
  fontWeightBold:      700,

  h1: { fontSize: '3rem',     fontWeight: 800, lineHeight: 1.15, letterSpacing: '-0.03em' },
  h2: { fontSize: '2.25rem',  fontWeight: 700, lineHeight: 1.2,  letterSpacing: '-0.025em' },
  h3: { fontSize: '1.75rem',  fontWeight: 700, lineHeight: 1.25, letterSpacing: '-0.02em' },
  h4: { fontSize: '1.375rem', fontWeight: 600, lineHeight: 1.3,  letterSpacing: '-0.015em' },
  h5: { fontSize: '1.125rem', fontWeight: 600, lineHeight: 1.4,  letterSpacing: '-0.01em' },
  h6: { fontSize: '1rem',     fontWeight: 600, lineHeight: 1.5,  letterSpacing: '-0.005em' },

  body1: { fontSize: '1rem',      fontWeight: 400, lineHeight: 1.6,  letterSpacing: '0em' },
  body2: { fontSize: '0.875rem',  fontWeight: 400, lineHeight: 1.57, letterSpacing: '0em' },

  subtitle1: { fontSize: '1rem',     fontWeight: 500, lineHeight: 1.5  },
  subtitle2: { fontSize: '0.875rem', fontWeight: 500, lineHeight: 1.57 },

  caption:  { fontSize: '0.75rem',   fontWeight: 400, lineHeight: 1.5, letterSpacing: '0.01em' },
  overline: { fontSize: '0.6875rem', fontWeight: 600, lineHeight: 1.6, letterSpacing: '0.08em', textTransform: 'uppercase' },
  button:   { fontSize: '0.875rem',  fontWeight: 600, lineHeight: 1.5, letterSpacing: '0.01em', textTransform: 'none' },
};