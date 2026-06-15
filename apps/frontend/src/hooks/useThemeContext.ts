import { useContext } from 'react';
import { ThemeContext , type  ThemeContextValue } from '@/contexts/themeContext';

export function useThemeContext(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useThemeContext must be used inside ThemeContextProvider');
  return ctx;
}