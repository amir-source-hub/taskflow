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
    const [mode, setMode] = useState<ThemeMode>(() => {
        const stored = localStorage.getItem('themeMode');
        return (stored === 'dark' || stored === 'light') ? stored : 'light';
    });

    const toggleTheme = () =>
        setMode((prev) => {
            const next = prev === 'light' ? 'dark' : 'light';
            localStorage.setItem('themeMode', next);
            return next;
        });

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