import type { PaletteOptions } from '@mui/material/styles';

export const brand = {
    indigo: {
        50:  '#EEF2FF',
        100: '#E0E7FF',
        200: '#C7D2FE',
        300: '#A5B4FC',
        400: '#818CF8',
        500: '#6366F1',
        600: '#4F46E5',
        700: '#4338CA',
        800: '#3730A3',
        900: '#312E81',
    },
    neutral: {
        0:   '#FFFFFF',
        50:  '#F8FAFC',
        100: '#F1F5F9',
        200: '#E2E8F0',
        300: '#CBD5E1',
        400: '#94A3B8',
        500: '#64748B',
        600: '#475569',
        700: '#334155',
        800: '#1E293B',
        900: '#0F172A',
        950: '#020617',
    },
    navy: {
        800: '#0F172A',
        900: '#080D1A',
    },
    success: { light: '#4ADE80', main: '#22C55E', dark: '#16A34A' },
    warning: { light: '#FCD34D', main: '#F59E0B', dark: '#D97706' },
    error:   { light: '#F87171', main: '#EF4444', dark: '#DC2626' },
    info:    { light: '#38BDF8', main: '#0EA5E9', dark: '#0284C7' },
} as const;

export const lightPallete : PaletteOptions = {
    mode: 'light',
    primary: {
        light: brand.indigo[400],
        main: brand.indigo[500],
        dark: brand.indigo[700],
        contrastText: '#FFFFFF'
    },
    secondary:{
        light:        brand.neutral[400],
        main:         brand.neutral[600],
        dark:         brand.neutral[800],
        contrastText: '#FFFFFF',
    },
    background:{
        default: brand.neutral[50],
        paper:   brand.neutral[0],
    },
    text: {
        primary:   brand.neutral[900],
        secondary: brand.neutral[500],
        disabled:  brand.neutral[300],
    },
    divider:  brand.neutral[200],
    success:  brand.success,
    warning:  brand.warning,
    error:    brand.error,
    info:     brand.info,
};

export const darkPallete: PaletteOptions = {
    mode: "dark",
    primary:{
        light:        brand.indigo[400],
        main:         brand.indigo[500],
        dark:         brand.indigo[700],
        contrastText: '#FFFFFF',
    },
    secondary:{
        light:        brand.neutral[500],
        main:         brand.neutral[400],
        dark:         brand.neutral[600],
        contrastText: brand.neutral[900],
    },
    background:{
        default: brand.navy[900],
        paper:   brand.navy[800],
    },
    text: {
        primary:   brand.neutral[50],
        secondary: brand.neutral[400],
        disabled:  brand.neutral[700],
    },
    divider:  brand.neutral[800],
    success:  brand.success,
    warning:  brand.warning,
    error:    brand.error,
    info:     brand.info,
};