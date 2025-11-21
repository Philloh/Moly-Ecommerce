'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface DarkModeContextType {
    isDark: boolean;
    toggleDarkMode: () => void;
}

const DarkModeContext = createContext<DarkModeContextType | undefined>(undefined);

export function DarkModeProvider({ children }: { children: ReactNode }) {
    const [isDark, setIsDark] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        // Load from localStorage
        const saved = localStorage.getItem('darkMode');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        setIsDark(saved !== null ? saved === 'true' : prefersDark);
        setMounted(true);
    }, []);

    useEffect(() => {
        if (!mounted) return;

        // Update localStorage and DOM
        localStorage.setItem('darkMode', String(isDark));
        document.documentElement.classList.toggle('dark', isDark);
    }, [isDark, mounted]);

    const toggleDarkMode = () => setIsDark(prev => !prev);

    if (!mounted) {
        return <>{children}</>;
    }

    return (
        <DarkModeContext.Provider value={{ isDark, toggleDarkMode }}>
            {children}
        </DarkModeContext.Provider>
    );
}

export function useDarkMode() {
    const context = useContext(DarkModeContext);
    
    // Return default values during SSR/hydration
    if (!context) {
        return {
            isDark: false,
            toggleDarkMode: () => {},
        };
    }
    
    return context;
}
