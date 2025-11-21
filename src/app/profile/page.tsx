'use client';

import { useState } from 'react';

export default function ProfilePage() {
    const [activeTab, setActiveTab] = useState('orders');

    // Mock user data
    const user = {
        name: 'Jane Doe',
        email: 'jane@example.com',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    };

    // Mock orders
    const orders = [
        { id: 'ORD-12345', date: 'Oct 15, 2023', total: 299.00, status: 'Delivered' },
        { id: 'ORD-12346', date: 'Sep 28, 2023', total: 150.00, status: 'Delivered' },
    ];

    return (
        <div className="bg-gray-50 pt-24 pb-12 min-h-screen">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Sidebar */}
                    <div className="bg-white rounded-lg shadow-sm p-6 h-fit">
                        <div className="flex flex-col items-center mb-8">
                            <img
                                src={user.avatar}
                                alt={user.name}
                                className="w-24 h-24 rounded-full object-cover mb-4"
                            />
                            <h2 className="text-xl font-serif font-bold">{user.name}</h2>
                            <p className="text-gray-500 text-sm">{user.email}</p>
                        </div>
                        <nav className="space-y-2">
                            <button
                                onClick={() => setActiveTab('orders')}
                                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-md transition-colors ${activeTab === 'orders' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'
                                    }`}
                            >
                                <span>Orders</span>
                            </button>
                            <button
                                onClick={() => setActiveTab('wishlist')}
                                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-md transition-colors ${activeTab === 'wishlist' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'
                                    }`}
                            >
                                <span>Wishlist</span>
                            </button>
                            <button
                                onClick={() => setActiveTab('settings')}
                                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-md transition-colors ${activeTab === 'settings' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'
                                    }`}
                            >
                                <span>Settings</span>
                            </button>
                            <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-md text-red-500 hover:bg-red-50 transition-colors">
                                <span>Sign Out</span>
                            </button>
                        </nav>
                    </div>

                    {/* Content */}
                    <div className="md:col-span-3 bg-white rounded-lg shadow-sm p-8">
                        {activeTab === 'orders' && (
                            <div>
                                <h3 className="text-2xl font-serif font-bold mb-6">Order History</h3>
                                <div className="space-y-4">
                                    {orders.map((order) => (
                                        <div key={order.id} className="border rounded-lg p-4 flex justify-between items-center">
                                            <div>
                                                <p className="font-medium">{order.id}</p>
                                                <p className="text-sm text-gray-500">{order.date}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-medium">${order.total.toFixed(2)}</p>
                                                <span className="inline-block px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
                                                    {order.status}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                        {activeTab === 'wishlist' && (
                            <div>
                                <h3 className="text-2xl font-serif font-bold mb-6">My Wishlist</h3>
                                <p className="text-gray-500">Your wishlist is empty.</p>
                            </div>
                        )}
                        {activeTab === 'settings' && (
                            <div>
                                <h3 className="text-2xl font-serif font-bold mb-6">Account Settings</h3>
                                <form className="space-y-4 max-w-md">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                        <input
                                            type="text"
                                            defaultValue={user.name}
                                            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-1 focus:ring-black"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                                        <input
                                            type="email"
                                            defaultValue={user.email}
                                            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-1 focus:ring-black"
                                        />
                                    </div>
                                    <button className="bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition-colors">
                                        Save Changes
                                    </button>
                                </form>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
