'use client';

import Link from 'next/link';

export default function SubscriptionCancelPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
            <div className="text-center max-w-md">
                <div className="text-orange-500 text-6xl mb-4">⚠</div>
                <h1 className="text-white text-4xl font-bold mb-2">Subscription Cancelled</h1>
                <p className="text-gray-400 mb-6">
                    Your VIP subscription was not completed. You can try again anytime, and we'll still be here
                    with great deals and products.
                </p>

                <div className="space-y-3">
                    <Link
                        href="/shop/vip"
                        className="block bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition"
                    >
                        Try Again
                    </Link>
                    <Link
                        href="/shop"
                        className="block bg-slate-700 hover:bg-slate-600 text-white px-6 py-3 rounded-lg font-semibold transition"
                    >
                        Browse Shop
                    </Link>
                </div>

                <div className="mt-8 p-4 bg-slate-800 rounded-lg border border-slate-700">
                    <p className="text-gray-400 text-sm">
                        <strong>Need help?</strong> Contact our support team - we're happy to assist!
                    </p>
                </div>
            </div>
        </div>
    );
}
