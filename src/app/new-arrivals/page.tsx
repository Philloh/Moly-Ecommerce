'use client';

import { useState, useEffect } from 'react';
import ProductCardCarousel from '@/components/ProductCardCarousel';
import { useDarkMode } from '@/context/DarkModeContext';
import Link from 'next/link';

interface ProductImage {
    id: string;
    url: string;
    thumbnail: string;
    alt: string;
}

interface Product {
    _id: string;
    name: string;
    images: ProductImage[];
    price: number;
    rating: number;
    numReviews: number;
}

const seededRandom = (seed: number) => {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
};

const productImages: ProductImage[] = [
    {
        id: '1',
        url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80',
        thumbnail: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=300&q=60',
        alt: 'Women\'s elegant black dress',
    },
    {
        id: '2',
        url: 'https://images.unsplash.com/photo-1595777707802-f3dd265e63c9?auto=format&fit=crop&w=800&q=80',
        thumbnail: 'https://images.unsplash.com/photo-1595777707802-f3dd265e63c9?auto=format&fit=crop&w=300&q=60',
        alt: 'Women\'s casual white cotton dress',
    },
    {
        id: '3',
        url: 'https://images.unsplash.com/photo-1614613535308-eb5fbd8f2c81?auto=format&fit=crop&w=800&q=80',
        thumbnail: 'https://images.unsplash.com/photo-1614613535308-eb5fbd8f2c81?auto=format&fit=crop&w=300&q=60',
        alt: 'Women\'s pink summer dress',
    },
    {
        id: '4',
        url: 'https://images.unsplash.com/photo-1595607774223-ef86624120d2?auto=format&fit=crop&w=800&q=80',
        thumbnail: 'https://images.unsplash.com/photo-1595607774223-ef86624120d2?auto=format&fit=crop&w=300&q=60',
        alt: 'Women\'s formal evening gown',
    },
    {
        id: '5',
        url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80',
        thumbnail: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=300&q=60',
        alt: 'Women\'s trendy street style',
    },
    {
        id: '6',
        url: 'https://images.unsplash.com/photo-1595591437281-260bbb06d6a6?auto=format&fit=crop&w=800&q=80',
        thumbnail: 'https://images.unsplash.com/photo-1595591437281-260bbb06d6a6?auto=format&fit=crop&w=300&q=60',
        alt: 'Women\'s luxury designer dress',
    },
    {
        id: '7',
        url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
        thumbnail: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=300&q=60',
        alt: 'Women\'s professional attire',
    },
    {
        id: '8',
        url: 'https://images.unsplash.com/photo-1571746282653-1f7d6ce381b1?auto=format&fit=crop&w=800&q=80',
        thumbnail: 'https://images.unsplash.com/photo-1571746282653-1f7d6ce381b1?auto=format&fit=crop&w=300&q=60',
        alt: 'Women\'s bohemian style dress',
    },
];

const newArrivals: Product[] = Array.from({ length: 16 }, (_, i) => ({
    _id: `new-${i + 1}`,
    name: `New Arrival ${i + 1}`,
    images: [
        productImages[i % productImages.length],
        productImages[(i + 1) % productImages.length],
        productImages[(i + 2) % productImages.length],
    ],
    price: Math.floor(seededRandom(i + 100) * 400) + 60,
    rating: 4.7,
    numReviews: Math.floor(seededRandom(i) * 30) + 5,
}));


export default function NewArrivalsPage() {
    const { isDark } = useDarkMode();
    const [animationKey, setAnimationKey] = useState(0);

    useEffect(() => {
        // Trigger animation on mount
        setAnimationKey(prev => prev + 1);
    }, []);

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
                        New Arrivals
                    </h1>
                    <p className={`text-xl md:text-2xl max-w-2xl mx-auto font-light ${
                        isDark ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                        Discover the latest additions to our exclusive collection
                    </p>
                </div>
            </section>

            {/* Products Grid */}
            <div className="max-w-7xl mx-auto px-4 py-16">
                <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
                    {newArrivals.map((product) => (
                        <div key={product._id} className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                            <ProductCardCarousel
                                product={{
                                    _id: product._id,
                                    name: product.name,
                                    image: product.images[0]?.url || '',
                                    images: product.images,
                                    price: product.price,
                                    rating: product.rating,
                                    numReviews: product.numReviews,
                                }}
                            />
                        </div>
                    ))}
                </div>
            </div>


            {/* Back to Shop */}
            <div className="max-w-7xl mx-auto px-4 py-8 text-center">
                <Link
                    href="/shop"
                    className={`inline-flex items-center space-x-2 font-semibold transition-colors duration-300 ${
                        isDark ? 'text-purple-400 hover:text-purple-300' : 'text-purple-600 hover:text-purple-700'
                    }`}
                >
                    <span>← Back to Shop</span>
                </Link>
            </div>
        </div>
    );
}
