'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useDarkMode } from '@/context/DarkModeContext';
import Link from 'next/link';
import ProductCardCarousel from '@/components/ProductCardCarousel';
import { useParams } from 'next/navigation';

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

const collectionDetails: Record<string, any> = {
    summer: {
        title: '☀️ Summer Collection',
        subtitle: 'Light, breathable fabrics perfect for warm days',
        description: 'Embrace the warmth with our vibrant summer collection. From breezy dresses to lightweight accessories, find everything you need to stay cool and stylish.',
        color: 'from-yellow-400 to-orange-500',
        items: 24,
    },
    winter: {
        title: '❄️ Winter Collection',
        subtitle: 'Cozy and warm pieces for the cold season',
        description: 'Bundle up in style with our luxurious winter essentials. Featuring layered pieces, warm fabrics, and timeless designs.',
        color: 'from-blue-400 to-cyan-500',
        items: 20,
    },
    evening: {
        title: '✨ Evening Wear',
        subtitle: 'Elegant and sophisticated pieces for special occasions',
        description: 'Make a statement at every event with our stunning evening collection. Crafted for those special moments.',
        color: 'from-purple-500 to-pink-500',
        items: 18,
    },
    casual: {
        title: '👟 Casual Chic',
        subtitle: 'Comfortable everyday wear with style',
        description: 'Elevate your everyday look with our casual collection that combines comfort and contemporary style.',
        color: 'from-green-400 to-blue-500',
        items: 28,
    },
    professional: {
        title: '💼 Professional',
        subtitle: 'Office essentials and business attire',
        description: 'Look sharp and stay confident in our professional collection designed for the modern workplace.',
        color: 'from-gray-500 to-slate-700',
        items: 22,
    },
    accessories: {
        title: '👜 Accessories',
        subtitle: 'The perfect finishing touch to any outfit',
        description: 'Complete your look with our curated selection of accessories that elevate any ensemble.',
        color: 'from-rose-400 to-red-500',
        items: 35,
    },
};

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6 },
    },
};

export default function CollectionPage() {
    const params = useParams();
    const collectionId = params.id as string;
    const { isDark } = useDarkMode();
    const [sortBy, setSortBy] = useState('popular');

    const collection = collectionDetails[collectionId] || collectionDetails.summer;

    // Generate products for this collection
    const products: Product[] = Array.from({ length: collection.items }, (_, i) => ({
        _id: `${collectionId}-${i + 1}`,
        name: `${collection.title.split(' ')[1]} Item ${i + 1}`,
        images: [
            productImages[i % productImages.length],
            productImages[(i + 1) % productImages.length],
            productImages[(i + 2) % productImages.length],
        ],
        price: Math.floor(seededRandom(i + 200) * 400) + 60,
        rating: 4.5 + (seededRandom(i) * 0.5),
        numReviews: Math.floor(seededRandom(i) * 50) + 5,
    }));

    return (
        <div className={`min-h-screen ${isDark ? 'bg-gray-900' : 'bg-white'} transition-colors duration-300`}>
            {/* Hero Section */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className={`pt-32 pb-16 px-4 text-center`}
            >
                <div className={`bg-gradient-to-r ${collection.color} py-20 rounded-2xl`}>
                    <motion.div
                        initial={{ y: -30 }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className={`text-5xl md:text-6xl font-serif font-bold mb-4 text-white`}>
                            {collection.title}
                        </h1>
                        <p className={`text-xl text-white/90 max-w-2xl mx-auto`}>
                            {collection.subtitle}
                        </p>
                    </motion.div>
                </div>

                {/* Description */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className={`text-lg mt-8 max-w-3xl mx-auto ${isDark ? 'text-gray-300' : 'text-gray-600'}`}
                >
                    {collection.description}
                </motion.p>
            </motion.div>

            {/* Filters and Sorting */}
            <div className="max-w-7xl mx-auto px-4 py-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col sm:flex-row justify-between items-center gap-6"
                >
                    <div className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                        Showing {collection.items} items
                    </div>

                    <div className="flex items-center gap-4">
                        <label className={`${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Sort by:</label>
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className={`px-4 py-2 rounded-lg font-medium transition-all ${
                                isDark
                                    ? 'bg-gray-800 text-white hover:bg-gray-700'
                                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                            }`}
                        >
                            <option value="popular">Most Popular</option>
                            <option value="newest">Newest</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="rating">Highest Rated</option>
                        </select>
                    </div>
                </motion.div>
            </div>

            {/* Products Grid */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="max-w-7xl mx-auto px-4 py-16"
            >
                <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
                    {products.map((product) => (
                        <motion.div key={product._id} variants={itemVariants}>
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
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Load More Button */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="text-center py-12"
            >
                <button className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 ${
                    isDark
                        ? 'bg-purple-600 text-white hover:bg-purple-700'
                        : 'bg-purple-500 text-white hover:bg-purple-600'
                }`}>
                    Load More Items
                </button>
            </motion.div>

            {/* Related Collections CTA */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className={`py-16 px-4 text-center ${isDark ? 'bg-gray-800' : 'bg-gray-100'}`}
            >
                <h2 className={`text-3xl font-serif font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    Explore Other Collections
                </h2>
                <p className={`mb-8 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                    Discover more styles that match your fashion sense
                </p>
                <Link
                    href="/collections"
                    className={`inline-block px-8 py-3 rounded-lg font-semibold transition-all duration-300 ${
                        isDark
                            ? 'bg-purple-600 text-white hover:bg-purple-700'
                            : 'bg-purple-500 text-white hover:bg-purple-600'
                    }`}
                >
                    View All Collections
                </Link>
            </motion.div>

            {/* Breadcrumb Navigation */}
            <div className="max-w-7xl mx-auto px-4 py-8 flex gap-2 items-center">
                <Link href="/" className={`${isDark ? 'text-purple-400 hover:text-purple-300' : 'text-purple-600 hover:text-purple-700'}`}>
                    Home
                </Link>
                <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>/</span>
                <Link href="/collections" className={`${isDark ? 'text-purple-400 hover:text-purple-300' : 'text-purple-600 hover:text-purple-700'}`}>
                    Collections
                </Link>
                <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>/</span>
                <span className={isDark ? 'text-gray-300' : 'text-gray-600'}>{collection.title}</span>
            </div>
        </div>
    );
}
