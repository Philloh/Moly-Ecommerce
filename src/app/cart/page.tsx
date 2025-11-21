'use client';

import Link from 'next/link';
import Image from 'next/image';
// import { Trash2, Minus, Plus } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function CartPage() {
    const { cartItems, removeFromCart, updateQty, cartTotal } = useCart();

    if (cartItems.length === 0) {
        return (
            <div className="min-h-screen pt-24 pb-12 flex flex-col items-center justify-center">
                <h2 className="text-2xl font-serif font-bold mb-4">Your Cart is Empty</h2>
                <p className="text-gray-500 mb-8">Looks like you haven't added anything yet.</p>
                <Link href="/shop" className="bg-black text-white px-8 py-3 rounded-md hover:bg-gray-800 transition-colors">
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-white pt-24 pb-12 min-h-screen">
            <div className="container mx-auto px-4">
                <h1 className="text-3xl font-serif font-bold mb-8">Shopping Cart</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-8">
                        {cartItems.map((item) => (
                            <div key={item._id} className="flex gap-6 border-b pb-6">
                                <div className="relative w-24 h-32 flex-shrink-0 rounded-md overflow-hidden bg-gray-100">
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        className="object-cover object-center"
                                    />
                                </div>
                                <div className="flex-1 flex flex-col justify-between">
                                    <div>
                                        <div className="flex justify-between">
                                            <h3 className="text-lg font-medium text-gray-900">
                                                <Link href={`/product/${item._id}`}>{item.name}</Link>
                                            </h3>
                                            <p className="text-lg font-medium text-gray-900">${item.price * item.qty}</p>
                                        </div>
                                        <p className="text-sm text-gray-500 mt-1">Size: {item.size} | Color: {item.color}</p>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <div className="flex items-center border rounded-md">
                                            <button
                                                onClick={() => updateQty(item._id, item.qty - 1)}
                                                className="p-2 hover:bg-gray-50"
                                            >
                                                -
                                            </button>
                                            <span className="px-4 py-1 text-sm font-medium">{item.qty}</span>
                                            <button
                                                onClick={() => updateQty(item._id, item.qty + 1)}
                                                className="p-2 hover:bg-gray-50"
                                            >
                                                +
                                            </button>
                                        </div>
                                        <button
                                            onClick={() => removeFromCart(item._id)}
                                            className="text-red-500 hover:text-red-700 flex items-center text-sm font-medium"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-gray-50 rounded-lg p-6 sticky top-24">
                            <h2 className="text-lg font-medium text-gray-900 mb-6">Order Summary</h2>
                            <div className="space-y-4 text-sm text-gray-600">
                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span className="font-medium text-gray-900">${cartTotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Shipping</span>
                                    <span className="font-medium text-gray-900">Free</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Tax Estimate</span>
                                    <span className="font-medium text-gray-900">${(cartTotal * 0.08).toFixed(2)}</span>
                                </div>
                                <div className="border-t pt-4 flex justify-between text-base font-bold text-gray-900">
                                    <span>Total</span>
                                    <span>${(cartTotal * 1.08).toFixed(2)}</span>
                                </div>
                            </div>
                            <button className="w-full bg-black text-white py-4 rounded-md mt-8 font-medium hover:bg-gray-800 transition-colors shadow-lg">
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
