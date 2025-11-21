'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function VIPPage() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [userEmail, setUserEmail] = useState('');
    const [hasSubscription, setHasSubscription] = useState(false);

    useEffect(() => {
        // Get user email from session/auth (placeholder)
        const email = localStorage.getItem('userEmail') || '';
        setUserEmail(email);

        // Check if user has active subscription
        if (email) {
            checkSubscription(email);
        }
    }, []);

    const checkSubscription = async (email: string) => {
        try {
            // Placeholder: Replace with actual user ID from auth
            const response = await fetch('/api/subscription/user/user123');
            if (response.ok) {
                const data = await response.json();
                setHasSubscription(data.hasSubscription);
            }
        } catch (err) {
            console.error('Failed to check subscription:', err);
        }
    };

    const handleSubscribe = async (plan: 'vip_monthly' | 'vip_annual') => {
        if (!userEmail) {
            setError('Please log in to subscribe');
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const response = await fetch('/api/subscription/create', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    plan,
                    email: userEmail,
                    userId: 'user123', // Replace with actual user ID from auth
                }),
            });

            if (!response.ok) {
                throw new Error('Failed to create subscription');
            }

            const data = await response.json();
            window.location.href = data.url;
        } catch (err: any) {
            setError(err.message || 'Subscription failed');
            setLoading(false);
        }
    };

    const features = [
        { name: 'Discount on all purchases', monthly: '15%', annual: '20%' },
        { name: 'Free shipping', monthly: '✓', annual: '✓' },
        { name: 'Early access to new products', monthly: '✓', annual: '✓' },
        { name: 'VIP support', monthly: '✓', annual: '✓' },
        { name: 'Birthday discount', monthly: '5%', annual: '10%' },
        { name: 'Exclusive gift wrappings', monthly: '2 free/month', annual: 'Unlimited' },
        { name: 'Member-only events', monthly: '✓', annual: '✓' },
        { name: 'Reward points bonus', monthly: '2x', annual: '3x' },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-4">
            {/* Hero Section */}
            <div className="max-w-4xl mx-auto text-center py-12">
                <div className="mb-4 inline-block bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-2 rounded-full">
                    <span className="text-white text-sm font-semibold">Premium Membership</span>
                </div>
                <h1 className="text-white text-5xl font-bold mb-4">
                    Unlock VIP Benefits
                </h1>
                <p className="text-gray-400 text-xl max-w-2xl mx-auto">
                    Join our VIP community and enjoy exclusive discounts, free shipping, and early access
                    to new products. Start your premium experience today.
                </p>

                {hasSubscription && (
                    <div className="mt-6 inline-block bg-green-900 border border-green-700 text-green-200 px-6 py-3 rounded-lg">
                        ✓ You are already a VIP member! Enjoy your benefits.
                    </div>
                )}
            </div>

            {/* Pricing Plans */}
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                {/* Monthly Plan */}
                <div className="bg-slate-800 rounded-lg border border-slate-700 overflow-hidden hover:border-purple-600 transition">
                    <div className="bg-gradient-to-r from-purple-900 to-indigo-900 px-6 py-8">
                        <h2 className="text-white text-2xl font-bold">VIP Monthly</h2>
                        <p className="text-gray-400 text-sm mt-2">Flexible monthly plan</p>
                    </div>

                    <div className="p-8">
                        <div className="mb-6">
                            <span className="text-white text-5xl font-bold">$99</span>
                            <span className="text-gray-400 text-lg">/month</span>
                        </div>

                        <button
                            onClick={() => handleSubscribe('vip_monthly')}
                            disabled={loading || hasSubscription}
                            className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-900 text-white font-bold py-3 rounded-lg transition mb-6"
                        >
                            {loading ? 'Processing...' : hasSubscription ? 'Already Subscribed' : 'Subscribe Now'}
                        </button>

                        <p className="text-gray-400 text-sm text-center mb-6">
                            Cancel anytime. No long-term commitment required.
                        </p>

                        <ul className="space-y-3">
                            <li className="text-gray-300 flex items-center">
                                <span className="text-purple-400 mr-3">✓</span>
                                15% off all purchases
                            </li>
                            <li className="text-gray-300 flex items-center">
                                <span className="text-purple-400 mr-3">✓</span>
                                Free shipping worldwide
                            </li>
                            <li className="text-gray-300 flex items-center">
                                <span className="text-purple-400 mr-3">✓</span>
                                Early access to new collections
                            </li>
                            <li className="text-gray-300 flex items-center">
                                <span className="text-purple-400 mr-3">✓</span>
                                Priority customer support
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Annual Plan */}
                <div className="bg-slate-800 rounded-lg border-2 border-purple-600 overflow-hidden ring-2 ring-purple-600 ring-offset-2 ring-offset-slate-900">
                    <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-8 flex justify-between items-start">
                        <div>
                            <h2 className="text-white text-2xl font-bold">VIP Annual</h2>
                            <p className="text-gray-200 text-sm mt-2">Best value</p>
                        </div>
                        <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                            Save 20%
                        </span>
                    </div>

                    <div className="p-8">
                        <div className="mb-6">
                            <span className="text-white text-5xl font-bold">$999</span>
                            <span className="text-gray-400 text-lg">/year</span>
                            <div className="text-green-400 text-sm mt-2">
                                Save $189 vs monthly
                            </div>
                        </div>

                        <button
                            onClick={() => handleSubscribe('vip_annual')}
                            disabled={loading || hasSubscription}
                            className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-900 text-white font-bold py-3 rounded-lg transition mb-6"
                        >
                            {loading ? 'Processing...' : hasSubscription ? 'Already Subscribed' : 'Subscribe Now'}
                        </button>

                        <p className="text-gray-400 text-sm text-center mb-6">
                            Secure your savings for 12 months.
                        </p>

                        <ul className="space-y-3">
                            <li className="text-gray-300 flex items-center">
                                <span className="text-green-400 mr-3">✓</span>
                                20% off all purchases
                            </li>
                            <li className="text-gray-300 flex items-center">
                                <span className="text-green-400 mr-3">✓</span>
                                Free shipping worldwide
                            </li>
                            <li className="text-gray-300 flex items-center">
                                <span className="text-green-400 mr-3">✓</span>
                                Early access to new collections
                            </li>
                            <li className="text-gray-300 flex items-center">
                                <span className="text-green-400 mr-3">✓</span>
                                Priority customer support
                            </li>
                            <li className="text-gray-300 flex items-center">
                                <span className="text-green-400 mr-3">✓</span>
                                Unlimited gift wrapping
                            </li>
                            <li className="text-gray-300 flex items-center">
                                <span className="text-green-400 mr-3">✓</span>
                                3x reward points
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Features Comparison */}
            <div className="max-w-4xl mx-auto mb-16">
                <h2 className="text-white text-3xl font-bold mb-8 text-center">
                    Complete Feature Comparison
                </h2>

                <div className="bg-slate-800 rounded-lg border border-slate-700 overflow-hidden">
                    <div className="grid grid-cols-3 bg-slate-900">
                        <div className="px-6 py-4 text-gray-400 font-semibold">Feature</div>
                        <div className="px-6 py-4 text-gray-400 font-semibold">Monthly</div>
                        <div className="px-6 py-4 text-gray-400 font-semibold">Annual</div>
                    </div>

                    {features.map((feature, idx) => (
                        <div key={idx} className="grid grid-cols-3 border-t border-slate-700">
                            <div className="px-6 py-4 text-gray-300">{feature.name}</div>
                            <div className="px-6 py-4 text-gray-400">{feature.monthly}</div>
                            <div className="px-6 py-4 text-gray-400">{feature.annual}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* FAQ Section */}
            <div className="max-w-4xl mx-auto mb-16">
                <h2 className="text-white text-3xl font-bold mb-8 text-center">
                    Frequently Asked Questions
                </h2>

                <div className="space-y-4">
                    {[
                        {
                            q: 'Can I cancel my subscription anytime?',
                            a: 'Yes, you can cancel your subscription at any time. Your access continues until the end of your billing period.',
                        },
                        {
                            q: 'How do I upgrade from monthly to annual?',
                            a: 'Contact our support team and we will help you upgrade. Any remaining balance will be credited toward your annual subscription.',
                        },
                        {
                            q: 'Are the discounts applied automatically?',
                            a: 'Yes, once your subscription is active, all discounts are automatically applied to your purchases.',
                        },
                        {
                            q: 'When will I receive my reward points?',
                            a: 'Reward points are credited to your account immediately after each purchase.',
                        },
                    ].map((item, idx) => (
                        <div key={idx} className="bg-slate-800 rounded-lg p-6 border border-slate-700">
                            <h3 className="text-white font-semibold mb-2">{item.q}</h3>
                            <p className="text-gray-400">{item.a}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Error Message */}
            {error && (
                <div className="max-w-4xl mx-auto mb-8 bg-red-900 border border-red-700 text-red-200 px-6 py-4 rounded-lg">
                    {error}
                </div>
            )}

            {/* CTA */}
            <div className="max-w-4xl mx-auto text-center py-8">
                <p className="text-gray-400 mb-4">Ready to join our VIP community?</p>
                <Link
                    href="/shop"
                    className="inline-block bg-slate-700 hover:bg-slate-600 text-white px-8 py-3 rounded-lg font-semibold transition"
                >
                    Back to Shop
                </Link>
            </div>
        </div>
    );
}
