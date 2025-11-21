'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface ProductProps {
    product: {
        _id: string;
        name: string;
        image: string;
        price: number;
        rating: number;
        numReviews: number;
    };
}

export default function ProductCard({ product }: ProductProps) {
    const [isAdded, setIsAdded] = useState(false);
    const [isWishlisted, setIsWishlisted] = useState(false);

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 1500);
    };

    const handleWishlist = (e: React.MouseEvent) => {
        e.preventDefault();
        setIsWishlisted(!isWishlisted);
    };

    return (
        <motion.div
            className="group relative"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            viewport={{ once: true }}
        >
            <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-lg bg-gray-200 dark:bg-gray-700 xl:aspect-h-8 xl:aspect-w-7">
                <motion.div
                    className="relative h-full w-full"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                >
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="h-full w-full object-cover object-center group-hover:opacity-75 transition-opacity"
                    />
                </motion.div>

                {/* Add to Cart Button */}
                <motion.button
                    onClick={handleAddToCart}
                    className="absolute bottom-4 right-4 bg-white dark:bg-gray-800 dark:text-white p-2 rounded-full shadow-md hover:bg-primary hover:text-white transition-colors"
                    aria-label={`Add ${product.name} to cart`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    animate={isAdded ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ duration: 0.4 }}
                >
                    <span className="text-xl">{isAdded ? '✓' : '+'}</span>
                </motion.button>

                {/* Wishlist Button */}
                <motion.button
                    onClick={handleWishlist}
                    className="absolute bottom-4 left-4 bg-white dark:bg-gray-800 dark:text-white p-2 rounded-full shadow-md hover:bg-red-500 hover:text-white transition-colors"
                    aria-label={`Add ${product.name} to wishlist`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <span className={`text-xl transition-colors ${isWishlisted ? 'text-red-500' : ''}`}>
                        ♥
                    </span>
                </motion.button>
            </div>

            {/* Product Info */}
            <motion.div
                className="mt-4 flex justify-between"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
            >
                <div className="flex-1">
                    <h3 className="text-sm text-gray-700 dark:text-gray-300">
                        <Link href={`/product/${product._id}`}>
                            <span
                                aria-hidden="true"
                                className="absolute inset-0"
                            />
                            {product.name}
                        </Link>
                    </h3>

                    {/* Rating */}
                    <div className="flex items-center mt-1">
                        <span
                            className="text-yellow-400"
                            aria-label={`Rating: ${product.rating} out of 5`}
                        >
                            ★
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">
                            {product.rating} ({product.numReviews} reviews)
                        </span>
                    </div>
                </div>

                {/* Price */}
                <motion.p
                    className="text-sm font-medium text-gray-900 dark:text-white"
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    ${product.price}
                </motion.p>
            </motion.div>
        </motion.div>
    );
}
