import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
    const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
        const storedTheme = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const initialDark = storedTheme === 'dark' || (!storedTheme && prefersDark);
        setIsDarkMode(initialDark);
    }, []);

    useEffect(() => {
        const root = document.documentElement;
        const theme = isDarkMode ? 'dark' : 'light';
        root.classList.toggle('dark', isDarkMode);
        localStorage.setItem('theme', theme);
    }, [isDarkMode]);

    const toggleTheme = () => {
        setIsDarkMode((value) => !value);
    };

    return (
        <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within ThemeProvider');
    }
    return context;
}
