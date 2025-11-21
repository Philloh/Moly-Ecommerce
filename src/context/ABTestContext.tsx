'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Variant = 'A' | 'B' | 'control';

interface ABTestContextType {
    variant: Variant;
    isLoading: boolean;
    recordEvent: (event: string, metadata?: any) => void;
}

const ABTestContext = createContext<ABTestContextType | undefined>(undefined);

export function ABTestProvider({ children }: { children: ReactNode }) {
    const [variant, setVariant] = useState<Variant>('control');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Initialize A/B test variant
        const saved = localStorage.getItem('abTestVariant');
        if (saved && ['A', 'B', 'control'].includes(saved)) {
            setVariant(saved as Variant);
        } else {
            // Random assignment: 40% A, 40% B, 20% control
            const rand = Math.random();
            const newVariant: Variant = rand < 0.4 ? 'A' : rand < 0.8 ? 'B' : 'control';
            setVariant(newVariant);
            localStorage.setItem('abTestVariant', newVariant);
        }
        setIsLoading(false);
    }, []);

    const recordEvent = (event: string, metadata?: any) => {
        // Send to analytics
        const payload = {
            event,
            variant,
            timestamp: new Date().toISOString(),
            userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'unknown',
            ...metadata,
        };

        // Log to console for now (integrate with analytics service)
        console.log('[A/B Test Event]', payload);

        // In production: send to analytics backend
        // fetch('/api/analytics/events', {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify(payload),
        // });
    };

    return (
        <ABTestContext.Provider value={{ variant, isLoading, recordEvent }}>
            {children}
        </ABTestContext.Provider>
    );
}

export function useABTest() {
    const context = useContext(ABTestContext);
    if (!context) {
        throw new Error('useABTest must be used within ABTestProvider');
    }
    return context;
}
