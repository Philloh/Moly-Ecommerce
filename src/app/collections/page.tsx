'use client';

import Link from 'next/link';
import { useDarkMode } from '@/context/DarkModeContext';

interface Collection {
    id: string;
    name: string;
    description: string;
    image: string;
    color: string;
    icon: string;
    products: number;
}

const collections: Collection[] = [
    {
        id: 'summer',
        name: 'Summer Collection',
        description: 'Light, breathable fabrics perfect for warm days',
        image: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=800&q=80',
        color: 'from-yellow-400 to-orange-500',
        icon: '',
        products: 45,
    },
    {
        id: 'winter',
        name: 'Winter Collection',
        description: 'Cozy and warm pieces for the cold season',
        image: 'https://images.unsplash.com/photo-1539651198081-1e46c7f71424?auto=format&fit=crop&w=800&q=80',
        color: 'from-blue-400 to-cyan-500',
        icon: '',
        products: 38,
    },
    {
        id: 'evening',
        name: 'Evening Wear',
        description: 'Elegant and sophisticated pieces for special occasions',
        image: 'https://images.unsplash.com/photo-1595607774223-ef86624120d2?auto=format&fit=crop&w=800&q=80',
        color: 'from-purple-500 to-pink-500',
        icon: '',
        products: 32,
    },
    {
        id: 'casual',
        name: 'Casual Chic',
        description: 'Comfortable everyday wear with style',
        image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
        color: 'from-green-400 to-blue-500',
        icon: '',
        products: 56,
    },
    {
        id: 'professional',
        name: 'Professional',
        description: 'Office essentials and business attire',
        image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=800&q=80',
        color: 'from-gray-500 to-slate-700',
        icon: '',
        products: 41,
    },
    {
        id: 'accessories',
        name: 'Accessories',
        description: 'The perfect finishing touch to any outfit',
        image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
        color: 'from-rose-400 to-red-500',
        icon: '',
        products: 67,
    },
];


export default function CollectionsPage() {
    const { isDark } = useDarkMode();

    return (
        <div className={`min-h-screen ${isDark ? 'bg-gray-900' : 'bg-white'} transition-colors duration-300`}>
            {/* Hero Section */}
            <section className={`w-full h-96 relative flex items-center justify-center overflow-hidden pt-24 ${
                isDark ? 'bg-gray-800' : 'bg-gray-50'
            }`}>
                <div className="relative z-10 text-center px-4">
                    <h1 className={`text-5xl md:text-6xl font-serif font-bold mb-6 ${
                        isDark ? 'text-white' : 'text-gray-900'
                    }`}>
                        Collections
                    </h1>
                    <p className={`text-xl md:text-2xl max-w-2xl mx-auto font-light ${
                        isDark ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                        Explore our curated collections with unique styles and characters
                    </p>
                </div>
            </section>

            {/* Collections Grid */}
            <div className="max-w-7xl mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {collections.map((collection) => (
                        <Link href={`/collections/${collection.id}`} key={collection.id}>
                            <div className="group cursor-pointer rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 h-64 relative">
                                {/* Background Image */}
                                <img
                                    src={collection.image}
                                    alt={collection.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300" />

                                {/* Content */}
                                <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                                    <h3 className="text-2xl font-serif font-bold mb-2">{collection.name}</h3>
                                    <p className="text-gray-200 text-sm mb-4">{collection.description}</p>
                                    <span className="text-sm font-semibold">{collection.products} items</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            {/* Back to Shop */}
            <div className="max-w-7xl mx-auto px-4 py-8 text-center">
                <Link
                    href="/shop"
                    className={`inline-flex items-center space-x-2 font-semibold transition-colors duration-300 ${
                        isDark ? 'text-indigo-400 hover:text-indigo-300' : 'text-indigo-600 hover:text-indigo-700'
                    }`}
                >
                    <span>← Back to Shop</span>
                </Link>
            </div>
        </div>
    );
}
