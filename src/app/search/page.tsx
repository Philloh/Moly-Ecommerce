'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useDarkMode } from '@/context/DarkModeContext';
import ProductCardCarousel from '@/components/ProductCardCarousel';
import { X, Search as SearchIcon } from 'lucide-react';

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

// Sample product names for search
const productNames = [
    'Luxury Black Dress', 'White Cotton Casual', 'Pink Summer Dress', 'Formal Evening Gown',
    'Street Style Outfit', 'Designer Luxury Piece', 'Professional Blazer', 'Bohemian Dress',
    'Elegant Silk Gown', 'Chic Casual Wear', 'Summer Collection', 'Winter Warmth',
    'Professional Attire', 'Casual Chic', 'Evening Elegance', 'Day Dress',
];

export default function SearchPage() {
    const { isDark } = useDarkMode();
    const [searchQuery, setSearchQuery] = useState('');
    const [results, setResults] = useState<Product[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);

    // Filter products based on search query
    useEffect(() => {
        if (!searchQuery.trim()) {
            setResults([]);
            setHasSearched(false);
            return;
        }

        setIsSearching(true);
        // Simulate search delay
        const timer = setTimeout(() => {
            const query = searchQuery.toLowerCase();
            
            // Generate mock products that match search
            const filteredProducts: Product[] = productNames
                .map((name, idx) => {
                    if (name.toLowerCase().includes(query) || 
                        productNames[idx].toLowerCase().includes(query)) {
                        return {
                            _id: `search-${idx}`,
                            name: name,
                            images: [
                                productImages[idx % productImages.length],
                                productImages[(idx + 1) % productImages.length],
                                productImages[(idx + 2) % productImages.length],
                            ],
                            price: Math.floor(seededRandom(idx) * 400) + 60,
                            rating: 4.5 + (seededRandom(idx) * 0.5),
                            numReviews: Math.floor(seededRandom(idx) * 50) + 5,
                        };
                    }
                    return null;
                })
                .filter((p): p is Product => p !== null);

            // If no exact matches, show suggestions
            if (filteredProducts.length === 0) {
                const suggestions = productNames
                    .map((name, idx) => ({
                        _id: `search-${idx}`,
                        name: name,
                        images: [
                            productImages[idx % productImages.length],
                            productImages[(idx + 1) % productImages.length],
                            productImages[(idx + 2) % productImages.length],
                        ],
                        price: Math.floor(seededRandom(idx) * 400) + 60,
                        rating: 4.5 + (seededRandom(idx) * 0.5),
                        numReviews: Math.floor(seededRandom(idx) * 50) + 5,
                    }))
                    .slice(0, 12);
                setResults(suggestions);
            } else {
                setResults(filteredProducts);
            }

            setHasSearched(true);
            setIsSearching(false);
        }, 300);

        return () => clearTimeout(timer);
    }, [searchQuery]);

    const handleClearSearch = () => {
        setSearchQuery('');
        setResults([]);
        setHasSearched(false);
    };

    return (
        <div className={`min-h-screen ${isDark ? 'bg-gray-900' : 'bg-white'} transition-colors duration-300`}>
            {/* Search Hero */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                className={`pt-32 pb-16 px-4 ${isDark ? 'bg-gradient-to-b from-purple-900 to-gray-900' : 'bg-gradient-to-b from-purple-50 to-white'}`}
            >
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ y: -20 }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-8"
                    >
                        <h1 className={`text-5xl md:text-6xl font-serif font-bold mb-4 ${
                            isDark ? 'text-white' : 'text-gray-900'
                        }`}>
                            🔍 Search
                        </h1>
                        <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                            Find your perfect piece in our collection
                        </p>
                    </motion.div>

                    {/* Search Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className={`relative mb-8 ${
                            isDark ? 'bg-gray-800' : 'bg-white'
                        } rounded-lg shadow-lg overflow-hidden`}
                    >
                        <div className="flex items-center px-6 py-4">
                            <SearchIcon className={`w-6 h-6 ${isDark ? 'text-gray-400' : 'text-gray-500'} mr-4`} />
                            <input
                                type="text"
                                placeholder="Search products, categories, styles..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className={`w-full outline-none text-lg ${
                                    isDark
                                        ? 'bg-gray-800 text-white placeholder-gray-500'
                                        : 'bg-white text-gray-900 placeholder-gray-400'
                                }`}
                                autoFocus
                            />
                            {searchQuery && (
                                <button
                                    onClick={handleClearSearch}
                                    className={`ml-4 p-2 rounded-full ${
                                        isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
                                    } transition-colors`}
                                    aria-label="Clear search"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            )}
                        </div>
                    </motion.div>

                    {/* Search Stats */}
                    {hasSearched && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className={`text-center text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
                        >
                            {isSearching ? (
                                <span>Searching...</span>
                            ) : results.length > 0 ? (
                                <span>Found {results.length} {results.length === 1 ? 'product' : 'products'}</span>
                            ) : (
                                <span>No products found for "{searchQuery}"</span>
                            )}
                        </motion.div>
                    )}
                </div>
            </motion.div>

            {/* Search Suggestions */}
            {!hasSearched && !searchQuery && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    className="max-w-6xl mx-auto px-4 py-16"
                >
                    <h2 className={`text-2xl font-serif font-bold mb-8 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        Popular Searches
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {['Summer', 'Winter', 'Casual', 'Evening', 'Professional', 'Accessories', 'New Arrivals', 'Bestsellers'].map((tag) => (
                            <button
                                key={tag}
                                onClick={() => setSearchQuery(tag)}
                                className={`p-4 rounded-lg font-medium transition-all hover:scale-105 ${
                                    isDark
                                        ? 'bg-gray-800 text-white hover:bg-purple-600'
                                        : 'bg-gray-100 text-gray-900 hover:bg-purple-500 hover:text-white'
                                }`}
                            >
                                {tag}
                            </button>
                        ))}
                    </div>
                </motion.div>
            )}

            {/* Results Grid */}
            {hasSearched && results.length > 0 && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    className="max-w-7xl mx-auto px-4 py-16"
                >
                    <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
                        {results.map((product) => (
                            <ProductCardCarousel
                                key={product._id}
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
                        ))}
                    </div>
                </motion.div>
            )}

            {/* No Results */}
            {hasSearched && results.length === 0 && !isSearching && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="max-w-4xl mx-auto px-4 py-20 text-center"
                >
                    <div className="text-6xl mb-4">🔎</div>
                    <h2 className={`text-2xl font-serif font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        No products found
                    </h2>
                    <p className={`text-lg mb-8 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                        Try searching for different keywords or browse our collections
                    </p>
                    <div className="flex gap-4 justify-center">
                        <Link
                            href="/collections"
                            className="px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors"
                        >
                            Browse Collections
                        </Link>
                        <Link
                            href="/shop"
                            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                                isDark
                                    ? 'bg-gray-800 text-white hover:bg-gray-700'
                                    : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
                            }`}
                        >
                            Go to Shop
                        </Link>
                    </div>
                </motion.div>
            )}

            {/* Back to Shop */}
            <div className="max-w-7xl mx-auto px-4 py-8 text-center">
                <Link
                    href="/shop"
                    className={`inline-flex items-center space-x-2 font-semibold transition-colors ${
                        isDark ? 'text-purple-400 hover:text-purple-300' : 'text-purple-600 hover:text-purple-700'
                    }`}
                >
                    <span>← Back to Shop</span>
                </Link>
            </div>
        </div>
    );
}
