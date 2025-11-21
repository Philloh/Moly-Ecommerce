'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';

export default function CheckoutPage() {
    const { cartItems, cartTotal } = useCart();
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [shippingInfo, setShippingInfo] = useState({
        name: '',
        address: '',
        city: '',
        state: '',
        zip: '',
        country: 'US',
    });
    const [error, setError] = useState<string | null>(null);

    const handleCheckout = async () => {
        if (!email || !shippingInfo.name || !shippingInfo.address) {
            setError('Please fill in all required fields');
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const response = await fetch('/api/checkout/session', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    items: cartItems,
                    userId: 'user123', // Replace with actual user ID from auth
                    email,
                    shippingAddress: shippingInfo,
                }),
            });

            if (!response.ok) {
                throw new Error('Failed to create checkout session');
            }

            const data = await response.json();

            if (data.url) {
                window.location.href = data.url;
            }
        } catch (err: any) {
            setError(err.message || 'Checkout failed');
            setLoading(false);
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-4">
                <div className="max-w-2xl mx-auto mt-12 text-center">
                    <h1 className="text-white text-4xl font-bold mb-4">Your Cart is Empty</h1>
                    <Link
                        href="/shop"
                        className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
                    >
                        Continue Shopping
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-4">
            <div className="max-w-6xl mx-auto mt-12">
                <h1 className="text-white text-4xl font-bold mb-12">Checkout</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Checkout Form */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Email */}
                        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
                            <label className="block text-white font-semibold mb-2">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                className="w-full px-4 py-2 rounded-lg bg-slate-700 text-white placeholder-gray-400 border border-slate-600 focus:border-blue-500 focus:outline-none"
                            />
                        </div>

                        {/* Shipping Information */}
                        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
                            <h2 className="text-white text-xl font-bold mb-4">Shipping Address</h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-white font-semibold mb-2">Full Name</label>
                                    <input
                                        type="text"
                                        value={shippingInfo.name}
                                        onChange={(e) =>
                                            setShippingInfo({ ...shippingInfo, name: e.target.value })
                                        }
                                        placeholder="John Doe"
                                        className="w-full px-4 py-2 rounded-lg bg-slate-700 text-white placeholder-gray-400 border border-slate-600 focus:border-blue-500 focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-white font-semibold mb-2">Address</label>
                                    <input
                                        type="text"
                                        value={shippingInfo.address}
                                        onChange={(e) =>
                                            setShippingInfo({ ...shippingInfo, address: e.target.value })
                                        }
                                        placeholder="123 Main St"
                                        className="w-full px-4 py-2 rounded-lg bg-slate-700 text-white placeholder-gray-400 border border-slate-600 focus:border-blue-500 focus:outline-none"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-white font-semibold mb-2">City</label>
                                        <input
                                            type="text"
                                            value={shippingInfo.city}
                                            onChange={(e) =>
                                                setShippingInfo({ ...shippingInfo, city: e.target.value })
                                            }
                                            placeholder="New York"
                                            className="w-full px-4 py-2 rounded-lg bg-slate-700 text-white placeholder-gray-400 border border-slate-600 focus:border-blue-500 focus:outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-white font-semibold mb-2">State</label>
                                        <input
                                            type="text"
                                            value={shippingInfo.state}
                                            onChange={(e) =>
                                                setShippingInfo({ ...shippingInfo, state: e.target.value })
                                            }
                                            placeholder="NY"
                                            className="w-full px-4 py-2 rounded-lg bg-slate-700 text-white placeholder-gray-400 border border-slate-600 focus:border-blue-500 focus:outline-none"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-white font-semibold mb-2">ZIP Code</label>
                                        <input
                                            type="text"
                                            value={shippingInfo.zip}
                                            onChange={(e) =>
                                                setShippingInfo({ ...shippingInfo, zip: e.target.value })
                                            }
                                            placeholder="10001"
                                            className="w-full px-4 py-2 rounded-lg bg-slate-700 text-white placeholder-gray-400 border border-slate-600 focus:border-blue-500 focus:outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-white font-semibold mb-2">Country</label>
                                        <input
                                            type="text"
                                            value={shippingInfo.country}
                                            onChange={(e) =>
                                                setShippingInfo({ ...shippingInfo, country: e.target.value })
                                            }
                                            placeholder="US"
                                            className="w-full px-4 py-2 rounded-lg bg-slate-700 text-white placeholder-gray-400 border border-slate-600 focus:border-blue-500 focus:outline-none"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="bg-red-900 border border-red-700 text-red-200 px-4 py-3 rounded-lg">
                                {error}
                            </div>
                        )}
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 sticky top-4">
                            <h2 className="text-white text-xl font-bold mb-6">Order Summary</h2>

                            <div className="space-y-4 mb-6 pb-6 border-b border-slate-700">
                                {cartItems.map((item: any, idx: number) => (
                                    <div key={idx} className="flex justify-between text-gray-300 text-sm">
                                        <span>
                                            {item.name} × {item.quantity}
                                        </span>
                                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between text-gray-300">
                                    <span>Subtotal:</span>
                                    <span>${cartTotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-300">
                                    <span>Shipping:</span>
                                    <span>Free</span>
                                </div>
                                <div className="flex justify-between text-gray-300">
                                    <span>Tax:</span>
                                    <span>${(cartTotal * 0.1).toFixed(2)}</span>
                                </div>
                            </div>

                            <div className="border-t border-slate-700 pt-6 mb-6">
                                <div className="flex justify-between text-white text-lg font-bold">
                                    <span>Total:</span>
                                    <span>${(cartTotal * 1.1).toFixed(2)}</span>
                                </div>
                            </div>

                            <button
                                onClick={handleCheckout}
                                disabled={loading}
                                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-900 text-white font-bold py-3 rounded-lg transition"
                            >
                                {loading ? 'Processing...' : 'Continue to Payment'}
                            </button>

                            <p className="text-gray-400 text-xs text-center mt-4">
                                You will be redirected to Stripe to complete payment
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
