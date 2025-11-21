'use client';

import { useDarkMode } from '@/context/DarkModeContext';
import { motion } from 'framer-motion';

export default function DarkModeToggle() {
    const { isDark, toggleDarkMode } = useDarkMode();

    return (
        <motion.button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
        >
            <motion.div
                animate={{ rotate: isDark ? 180 : 0 }}
                transition={{ duration: 0.3 }}
            >
                {isDark ? (
                    <span className="text-lg">☀️</span>
                ) : (
                    <span className="text-lg">🌙</span>
                )}
            </motion.div>
        </motion.button>
    );
}
