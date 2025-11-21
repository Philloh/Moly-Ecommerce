'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface ReferralStats {
    totalEarnings: number;
    referralCount: number;
}

interface ReferralContextType {
    referralCode: string;
    referralLink: string;
    rewards: {
        referrerBonus: number;
        refereeDiscount: number;
    };
    generateReferralLink: () => void;
    getReferralStats: () => Promise<ReferralStats>;
}

const ReferralContext = createContext<ReferralContextType | undefined>(undefined);

export function ReferralProvider({ children }: { children: ReactNode }) {
    const [referralCode, setReferralCode] = useState('');
    const [referralLink, setReferralLink] = useState('');

    const rewards = {
        referrerBonus: 10, // $10 credit
        refereeDiscount: 15, // $15 discount
    };

    useEffect(() => {
        // Load referral code from localStorage or generate
        const saved = localStorage.getItem('referralCode');
        if (saved) {
            setReferralCode(saved);
            setReferralLink(`${window.location.origin}?ref=${saved}`);
        } else {
            // In production, get from user profile
            const generated = `REF_${Math.random().toString(36).substring(2, 11).toUpperCase()}`;
            localStorage.setItem('referralCode', generated);
            setReferralCode(generated);
            setReferralLink(`${window.location.origin}?ref=${generated}`);
        }
    }, []);

    const generateReferralLink = () => {
        const newCode = `REF_${Date.now()}_${Math.random().toString(36).substring(2, 9).toUpperCase()}`;
        localStorage.setItem('referralCode', newCode);
        setReferralCode(newCode);
        setReferralLink(`${window.location.origin}?ref=${newCode}`);
    };

    const getReferralStats = async (): Promise<ReferralStats> => {
        // Mock implementation - in production, fetch from API
        const saved = localStorage.getItem('referralStats');
        if (saved) {
            return JSON.parse(saved);
        }
        return {
            totalEarnings: 0,
            referralCount: 0,
        };
    };

    return (
        <ReferralContext.Provider
            value={{
                referralCode,
                referralLink,
                rewards,
                generateReferralLink,
                getReferralStats,
            }}
        >
            {children}
        </ReferralContext.Provider>
    );
}

export function useReferral() {
    const context = useContext(ReferralContext);
    if (!context) {
        throw new Error('useReferral must be used within ReferralProvider');
    }
    return context;
}
