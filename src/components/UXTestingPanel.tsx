'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface UXFeedback {
    userAgent: string;
    timestamp: string;
    rating: number;
    category: string;
    feedback: string;
    device: 'mobile' | 'tablet' | 'desktop';
    viewportWidth: number;
}

interface UXTestSession {
    sessionId: string;
    startTime: string;
    interactions: string[];
    feedbackSubmitted: boolean;
}

export default function UXTestingPanel() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeTab, setActiveTab] = useState<'feedback' | 'metrics'>('feedback');
    const [rating, setRating] = useState(0);
    const [category, setCategory] = useState('general');
    const [feedback, setFeedback] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const getDeviceType = (): 'mobile' | 'tablet' | 'desktop' => {
        if (typeof window === 'undefined') return 'desktop';
        const width = window.innerWidth;
        if (width < 768) return 'mobile';
        if (width < 1024) return 'tablet';
        return 'desktop';
    };

    const handleSubmitFeedback = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const feedbackData: UXFeedback = {
            userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
            timestamp: new Date().toISOString(),
            rating,
            category,
            feedback,
            device: getDeviceType(),
            viewportWidth: typeof window !== 'undefined' ? window.innerWidth : 0,
        };

        try {
            const response = await fetch('/api/ux-feedback', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(feedbackData),
            });

            if (response.ok) {
                setSubmitted(true);
                setFeedback('');
                setRating(0);
                setTimeout(() => setSubmitted(false), 3000);
            }
        } catch (error) {
            console.error('Error submitting feedback:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {/* Floating Button */}
            <motion.button
                className="fixed bottom-6 right-6 z-40 bg-purple-600 hover:bg-purple-700 text-white rounded-full p-4 shadow-lg"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Open UX feedback panel"
                aria-expanded={isOpen}
            >
                <span className="text-xl">💬</span>
            </motion.button>

            {/* Panel */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="fixed bottom-24 right-6 z-40 w-96 bg-white dark:bg-gray-800 rounded-lg shadow-xl overflow-hidden"
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 flex justify-between items-center">
                            <h3 className="font-semibold">UX Feedback</h3>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="hover:bg-white/20 p-1 rounded"
                                aria-label="Close panel"
                            >
                                ✕
                            </button>
                        </div>

                        {/* Tabs */}
                        <div className="flex border-b border-gray-200 dark:border-gray-700">
                            <button
                                onClick={() => setActiveTab('feedback')}
                                className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
                                    activeTab === 'feedback'
                                        ? 'border-b-2 border-purple-600 text-purple-600 dark:text-purple-400'
                                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                                }`}
                            >
                                Feedback
                            </button>
                            <button
                                onClick={() => setActiveTab('metrics')}
                                className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
                                    activeTab === 'metrics'
                                        ? 'border-b-2 border-purple-600 text-purple-600 dark:text-purple-400'
                                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                                }`}
                            >
                                Metrics
                            </button>
                        </div>

                        {/* Content */}
                        <div className="p-4 max-h-96 overflow-y-auto">
                            {activeTab === 'feedback' ? (
                                <form onSubmit={handleSubmitFeedback} className="space-y-4">
                                    {/* Rating */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            How would you rate your experience?
                                        </label>
                                        <div className="flex gap-2">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <motion.button
                                                    key={star}
                                                    type="button"
                                                    onClick={() => setRating(star)}
                                                    className={`text-2xl transition-colors ${
                                                        star <= rating
                                                            ? 'text-yellow-400'
                                                            : 'text-gray-300 dark:text-gray-600'
                                                    }`}
                                                    whileHover={{ scale: 1.2 }}
                                                    whileTap={{ scale: 0.9 }}
                                                >
                                                    ★
                                                </motion.button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Category */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Category
                                        </label>
                                        <select
                                            value={category}
                                            onChange={(e) => setCategory(e.target.value)}
                                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                        >
                                            <option value="general">General</option>
                                            <option value="performance">Performance</option>
                                            <option value="navigation">Navigation</option>
                                            <option value="design">Design</option>
                                            <option value="feature">Feature Request</option>
                                            <option value="bug">Bug Report</option>
                                        </select>
                                    </div>

                                    {/* Feedback Text */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Your Feedback
                                        </label>
                                        <textarea
                                            value={feedback}
                                            onChange={(e) => setFeedback(e.target.value)}
                                            placeholder="Tell us what you think..."
                                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm resize-none"
                                            rows={3}
                                        />
                                    </div>

                                    {/* Submit Button */}
                                    <motion.button
                                        type="submit"
                                        disabled={!feedback || rating === 0 || loading}
                                        className="w-full px-4 py-2 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white rounded-lg font-medium transition-colors"
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        {loading ? 'Sending...' : 'Submit Feedback'}
                                    </motion.button>

                                    {/* Success Message */}
                                    {submitted && (
                                        <motion.div
                                            className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg text-green-700 dark:text-green-400 text-sm text-center"
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                        >
                                            ✓ Thank you for your feedback!
                                        </motion.div>
                                    )}
                                </form>
                            ) : (
                                /* Metrics Tab */
                                <div className="space-y-4">
                                    <MetricsItem label="Device Type" value={getDeviceType()} />
                                    <MetricsItem
                                        label="Viewport Width"
                                        value={typeof window !== 'undefined' ? `${window.innerWidth}px` : 'N/A'}
                                    />
                                    <MetricsItem
                                        label="Page Load Time"
                                        value={
                                            typeof performance !== 'undefined'
                                                ? `${Math.round(performance.timing.loadEventEnd - performance.timing.navigationStart)}ms`
                                                : 'N/A'
                                        }
                                    />
                                    <MetricsItem
                                        label="Session Duration"
                                        value={
                                            typeof sessionStorage !== 'undefined'
                                                ? sessionStorage.getItem('sessionStart')
                                                    ? `${Math.round((Date.now() - parseInt(sessionStorage.getItem('sessionStart') || '0')) / 1000)}s`
                                                    : 'N/A'
                                                : 'N/A'
                                        }
                                    />
                                    <MetricsItem
                                        label="Dark Mode"
                                        value={
                                            typeof document !== 'undefined'
                                                ? document.documentElement.classList.contains('dark')
                                                    ? 'Enabled'
                                                    : 'Disabled'
                                                : 'N/A'
                                        }
                                    />
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

function MetricsItem({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">{label}</span>
            <span className="text-sm font-semibold text-gray-900 dark:text-white">{value}</span>
        </div>
    );
}
