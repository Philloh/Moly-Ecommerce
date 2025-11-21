'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

interface AccessibilityContextType {
    isKeyboardNavigating: boolean;
    announceMessage: (message: string) => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: ReactNode }) {
    const [isKeyboardNavigating, setIsKeyboardNavigating] = useState(false);
    const [announcement, setAnnouncement] = useState('');

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Tab') {
                setIsKeyboardNavigating(true);
            }
        };

        const handleMouseDown = () => {
            setIsKeyboardNavigating(false);
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('mousedown', handleMouseDown);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('mousedown', handleMouseDown);
        };
    }, []);

    const announceMessage = (message: string) => {
        setAnnouncement(message);
        setTimeout(() => setAnnouncement(''), 1000);
    };

    return (
        <AccessibilityContext.Provider value={{ isKeyboardNavigating, announceMessage }}>
            {children}
            {/* Screen reader announcements */}
            <div
                className="sr-only"
                role="status"
                aria-live="polite"
                aria-atomic="true"
            >
                {announcement}
            </div>
        </AccessibilityContext.Provider>
    );
}

export function useAccessibility() {
    const context = useContext(AccessibilityContext);
    if (!context) {
        throw new Error('useAccessibility must be used within AccessibilityProvider');
    }
    return context;
}
