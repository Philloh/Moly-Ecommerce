'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';

export default function CheckoutSuccessPage() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const sessionId = searchParams.get('session_id');
    const [loading, setLoading] = useState(true);
    const [orderData, setOrderData] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!sessionId) {
            setError('No session found');
            setLoading(false);
            return;
        }

        const verifyPayment = async () => {
            try {
                const response = await fetch('/api/checkout/verify-session', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ sessionId }),
                });

                if (!response.ok) {
                    throw new Error('Failed to verify payment');
                }

                const data = await response.json();
                setOrderData(data);
            } catch (err: any) {
                setError(err.message || 'Payment verification failed');
            } finally {
                setLoading(false);
            }
        };

        verifyPayment();
    }, [sessionId]);

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
                    <p className="text-white text-lg">Verifying your payment...</p>
                </div>
            </div>
        );
    }

    if (error || !orderData) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
                <div className="text-center max-w-md">
                    <div className="text-red-500 text-5xl mb-4">✕</div>
                    <h1 className="text-white text-3xl font-bold mb-2">Payment Failed</h1>
                    <p className="text-gray-400 mb-6">{error || 'Something went wrong'}</p>
                    <Link
                        href="/shop"
                        className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
                    >
                        Back to Shop
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-4">
            <div className="max-w-2xl mx-auto mt-12">
                {/* Success Header */}
                <div className="text-center mb-12">
                    <div className="text-green-500 text-6xl mb-4">✓</div>
                    <h1 className="text-white text-4xl font-bold mb-2">Payment Successful!</h1>
                    <p className="text-gray-400 text-lg">
                        Thank you for your order. You should receive a confirmation email shortly.
                    </p>
                </div>

                {/* Order Summary Card */}
                <div className="bg-slate-800 rounded-lg shadow-xl p-8 mb-8 border border-slate-700">
                    <h2 className="text-white text-2xl font-bold mb-6">Order Summary</h2>

                    {/* Order Details */}
                    <div className="space-y-4 mb-8 pb-8 border-b border-slate-700">
                        <div className="flex justify-between text-gray-300">
                            <span>Order ID:</span>
                            <span className="font-mono text-sm">{orderData.orderId}</span>
                        </div>
                        <div className="flex justify-between text-gray-300">
                            <span>Session ID:</span>
                            <span className="font-mono text-sm truncate ml-4">{orderData.sessionId}</span>
                        </div>
                        <div className="flex justify-between text-gray-300">
                            <span>Email:</span>
                            <span>{orderData.email}</span>
                        </div>
                        <div className="flex justify-between text-gray-300">
                            <span>Payment Status:</span>
                            <span className="text-green-400 font-semibold">Completed</span>
                        </div>
                        <div className="flex justify-between text-gray-300">
                            <span>Order Date:</span>
                            <span>{new Date(orderData.createdAt).toLocaleDateString()}</span>
                        </div>
                    </div>

                    {/* Amount */}
                    <div className="flex justify-between items-center mb-8">
                        <span className="text-gray-300 text-lg">Total Amount:</span>
                        <span className="text-white text-3xl font-bold">
                            ${(orderData.totalAmount / 100).toFixed(2)}
                        </span>
                    </div>

                    {/* Items */}
                    {orderData.items && orderData.items.length > 0 && (
                        <div className="mb-8">
                            <h3 className="text-white font-semibold mb-4">Items Ordered</h3>
                            <div className="space-y-2">
                                {orderData.items.map((item: any, idx: number) => (
                                    <div
                                        key={idx}
                                        className="flex justify-between text-gray-400 text-sm"
                                    >
                                        <span>{item.name} × {item.quantity}</span>
                                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Shipping Address */}
                    {orderData.shippingAddress && (
                        <div className="border-t border-slate-700 pt-6">
                            <h3 className="text-white font-semibold mb-4">Shipping Address</h3>
                            <div className="text-gray-400 text-sm space-y-1">
                                <p>{orderData.shippingAddress.name}</p>
                                <p>{orderData.shippingAddress.address}</p>
                                <p>
                                    {orderData.shippingAddress.city}, {orderData.shippingAddress.state}{' '}
                                    {orderData.shippingAddress.zip}
                                </p>
                                <p>{orderData.shippingAddress.country}</p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Link
                        href="/profile"
                        className="block text-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
                    >
                        View Orders
                    </Link>
                    <Link
                        href="/shop"
                        className="block text-center bg-slate-700 hover:bg-slate-600 text-white px-6 py-3 rounded-lg font-semibold transition"
                    >
                        Continue Shopping
                    </Link>
                </div>

                {/* VIP Upsell */}
                <div className="mt-12 bg-gradient-to-r from-purple-900 to-indigo-900 rounded-lg p-8 border border-purple-700">
                    <h3 className="text-white text-2xl font-bold mb-2">Upgrade to VIP</h3>
                    <p className="text-gray-300 mb-6">
                        Get 15-20% off all purchases, free shipping, and early access to new products.
                    </p>
                    <Link
                        href="/shop/vip"
                        className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition"
                    >
                        Explore VIP Benefits
                    </Link>
                </div>
            </div>
        </div>
    );
}
