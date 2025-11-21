'use client';

import { useReferral } from '@/context/ReferralContext';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface ReferralStats {
    totalEarnings: number;
    referralCount: number;
}

export default function ReferralWidget() {
    const { referralCode, referralLink, getReferralStats } = useReferral();
    const [copied, setCopied] = useState(false);
    const [stats, setStats] = useState<ReferralStats>({ totalEarnings: 0, referralCount: 0 });

    useEffect(() => {
        getReferralStats().then(setStats);
    }, [getReferralStats]);

    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(referralLink);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (error) {
            console.error('Failed to copy:', error);
        }
    };

    const shareVia = (platform: string) => {
        const text = `Join me on Moly! Use my referral code ${referralCode} to get $15 off. ${referralLink}`;

        if (platform === 'twitter') {
            window.open(
                `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`,
                '_blank'
            );
        } else if (platform === 'facebook') {
            window.open(
                `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(referralLink)}`,
                '_blank'
            );
        } else if (platform === 'whatsapp') {
            window.open(
                `https://wa.me/?text=${encodeURIComponent(text)}`,
                '_blank'
            );
        }
    };

    return (
        <motion.div
            className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-700 rounded-lg p-6 border border-purple-200 dark:border-purple-800"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
        >
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        Referral Program
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        Share your unique code and earn $10 for each friend who joins
                    </p>
                </div>
                <div className="text-right">
                    <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                        ${stats.totalEarnings}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                        {stats.referralCount} referrals
                    </p>
                </div>
            </div>

            {/* Referral Code */}
            <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Your Referral Code
                </label>
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={referralCode}
                        readOnly
                        className="flex-1 px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded text-gray-900 dark:text-white"
                        aria-label="Referral code"
                    />
                    <motion.button
                        onClick={handleCopyLink}
                        className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded transition-colors"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        {copied ? '✓ Copied' : 'Copy'}
                    </motion.button>
                </div>
            </div>

            {/* Share Buttons */}
            <div className="flex gap-2">
                <motion.button
                    onClick={() => shareVia('twitter')}
                    className="flex-1 px-3 py-2 bg-blue-400 hover:bg-blue-500 text-white rounded text-sm font-medium transition-colors flex items-center justify-center gap-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label="Share on Twitter"
                >
                    𝕏
                </motion.button>
                <motion.button
                    onClick={() => shareVia('facebook')}
                    className="flex-1 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm font-medium transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label="Share on Facebook"
                >
                    f
                </motion.button>
                <motion.button
                    onClick={() => shareVia('whatsapp')}
                    className="flex-1 px-3 py-2 bg-green-500 hover:bg-green-600 text-white rounded text-sm font-medium transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label="Share on WhatsApp"
                >
                    💬
                </motion.button>
            </div>

            {/* Rewards Info */}
            <div className="mt-4 pt-4 border-t border-purple-200 dark:border-purple-800">
                <p className="text-xs text-gray-600 dark:text-gray-400">
                    ✓ You get $10 per referral • Your friend gets $15 off
                </p>
            </div>
        </motion.div>
    );
}
