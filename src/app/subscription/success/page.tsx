'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

export default function SubscriptionSuccessPage() {
    const searchParams = useSearchParams();
    const sessionId = searchParams.get('session_id');

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
            <div className="text-center max-w-md">
                <div className="text-green-500 text-6xl mb-4">✓</div>
                <h1 className="text-white text-4xl font-bold mb-2">Welcome to VIP!</h1>
                <p className="text-gray-400 mb-6">
                    Your VIP subscription is now active. Thank you for joining our premium community!
                    You can start enjoying exclusive benefits immediately.
                </p>

                <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 mb-6">
                    <h3 className="text-white font-semibold mb-3">What's Included:</h3>
                    <ul className="text-gray-400 text-sm space-y-2 text-left">
                        <li className="flex items-center">
                            <span className="text-green-400 mr-2">✓</span>
                            Exclusive discounts
                        </li>
                        <li className="flex items-center">
                            <span className="text-green-400 mr-2">✓</span>
                            Free worldwide shipping
                        </li>
                        <li className="flex items-center">
                            <span className="text-green-400 mr-2">✓</span>
                            Early access to new products
                        </li>
                        <li className="flex items-center">
                            <span className="text-green-400 mr-2">✓</span>
                            Priority customer support
                        </li>
                    </ul>
                </div>

                <div className="space-y-3">
                    <Link
                        href="/shop"
                        className="block bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition"
                    >
                        Start Shopping
                    </Link>
                    <Link
                        href="/profile"
                        className="block bg-slate-700 hover:bg-slate-600 text-white px-6 py-3 rounded-lg font-semibold transition"
                    >
                        View My Account
                    </Link>
                </div>

                <p className="text-gray-500 text-xs text-center mt-6">
                    Session ID: {sessionId || 'N/A'}
                </p>
            </div>
        </div>
    );
}
