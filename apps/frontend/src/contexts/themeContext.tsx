import { createContext, useMemo, useState, type ReactNode } from "react";
import { darkTheme, lightTheme } from "../theme";
import { CssBaseline, ThemeProvider } from "@mui/material";

type ThemeMode = 'light' | 'dark';

interface ThemeContextValue {
    mode : ThemeMode,
    toggleTheme : () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeContextProvider({children} : {children: ReactNode}) {
    const [mode, setMode] = useState<ThemeMode>('light');

    const toggleTheme = () =>
        setMode((prev) => (prev === 'light' ? 'dark' : 'light'));

    const theme = useMemo(() => (mode === 'light' ? lightTheme : darkTheme), [mode]);

    return (
        <ThemeContext.Provider value={{mode, toggleTheme}}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                {children}
            </ThemeProvider>
        </ThemeContext.Provider>
    );
}

export type { ThemeContextValue };
export { ThemeContext };