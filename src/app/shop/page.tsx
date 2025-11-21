'use client';

import { useState, useEffect } from 'react';
import ProductCardCarousel from '@/components/ProductCardCarousel';

// Seeded random function for consistent values between server and client
const seededRandom = (seed: number) => {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
};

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

// Mock data with multiple images
const productImages: ProductImage[] = [
    {
        id: '1',
        url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80',
        thumbnail: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=300&q=60',
        alt: 'Women\'s elegant black dress with gold details',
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
        alt: 'Women\'s trendy street style outfit',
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
        alt: 'Women\'s chic professional attire',
    },
    {
        id: '8',
        url: 'https://images.unsplash.com/photo-1571746282653-1f7d6ce381b1?auto=format&fit=crop&w=800&q=80',
        thumbnail: 'https://images.unsplash.com/photo-1571746282653-1f7d6ce381b1?auto=format&fit=crop&w=300&q=60',
        alt: 'Women\'s bohemian style dress',
    },
];

const mockProducts: Product[] = Array.from({ length: 12 }, (_, i) => ({
    _id: `${i + 1}`,
    name: `Luxury Item ${i + 1}`,
    images: [
        productImages[i % productImages.length],
        productImages[(i + 1) % productImages.length],
        productImages[(i + 2) % productImages.length],
    ],
    price: Math.floor(seededRandom(i) * 500) + 50,
    rating: 4.5,
    numReviews: 10,
}));

export default function ShopPage() {
    const [products, setProducts] = useState<Product[]>(mockProducts);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Fetch products from API when ready
        // const fetchProducts = async () => {
        //   try {
        //     setLoading(true);
        //     const res = await fetch('http://localhost:5000/api/products');
        //     const data = await res.json();
        //     setProducts(data);
        //   } catch (error) {
        //     console.error('Failed to fetch products:', error);
        //     setProducts(mockProducts);
        //   } finally {
        //     setLoading(false);
        //   }
        // };
        // fetchProducts();
    }, []);
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="w-full h-96 relative flex items-center justify-center overflow-hidden pt-24">
                <div className="relative z-10 text-center text-gray-900 px-4">
                    <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">
                        Shop Collection
                    </h1>
                    <p className="text-xl md:text-2xl max-w-2xl mx-auto font-light text-gray-600">
                        Discover our curated selection of premium women's wear
                    </p>
                </div>
            </section>

            {/* Products Section */}
            <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:max-w-7xl lg:px-8 py-16">
                <h2 className="text-3xl font-serif font-bold tracking-tight text-gray-900 mb-8">All Products</h2>

                {loading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
                        {products.map((product) => (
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
                ))}
                    </div>
                )}
            </div>
        </div>
    );
}
