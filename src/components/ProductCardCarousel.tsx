'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ProductImage {
    id: string;
    url: string;
    thumbnail: string;
    alt: string;
}

interface ProductProps {
    product: {
        _id: string;
        name: string;
        image: string;
        images?: ProductImage[];
        price: number;
        rating: number;
        numReviews: number;
    };
}

export default function ProductCard({ product }: ProductProps) {
    const [isAdded, setIsAdded] = useState(false);
    const [isWishlisted, setIsWishlisted] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isHovering, setIsHovering] = useState(false);

    // Use multiple images if available, otherwise use single image
    const images: ProductImage[] = (product.images && product.images.length > 0) 
        ? product.images 
        : [{ 
            id: '1', 
            url: product.image, 
            thumbnail: product.image, 
            alt: product.name 
          }];

    const currentImage = images[currentImageIndex];

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 1500);
    };

    const handleWishlist = (e: React.MouseEvent) => {
        e.preventDefault();
        setIsWishlisted(!isWishlisted);
    };

    const goToNextImage = (e: React.MouseEvent) => {
        e.preventDefault();
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
    };

    const goToPreviousImage = (e: React.MouseEvent) => {
        e.preventDefault();
        setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    const goToImage = (index: number, e: React.MouseEvent) => {
        e.preventDefault();
        setCurrentImageIndex(index);
    };

    return (
        <motion.div
            className="group relative"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            viewport={{ once: true }}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
        >
            <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-lg bg-gray-200 dark:bg-gray-700 xl:aspect-h-8 xl:aspect-w-7 relative">
                {/* Main Image with Progressive Loading */}
                <motion.div
                    className="relative h-full w-full"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                >
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentImageIndex}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="relative h-full w-full"
                        >
                            <Image
                                src={currentImage.url}
                                alt={currentImage.alt}
                                fill
                                className="h-full w-full object-cover object-center group-hover:opacity-75 transition-opacity"
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                priority={currentImageIndex === 0}
                                loading={currentImageIndex === 0 ? 'eager' : 'lazy'}
                                quality={80}
                            />
                        </motion.div>
                    </AnimatePresence>
                </motion.div>

                {/* Image Counter */}
                {images.length > 1 && (
                    <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-full text-white text-xs font-medium">
                        {currentImageIndex + 1}/{images.length}
                    </div>
                )}

                {/* Navigation Arrows */}
                {images.length > 1 && isHovering && (
                    <>
                        <motion.button
                            onClick={goToPreviousImage}
                            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm hover:bg-white dark:hover:bg-gray-700 p-2 rounded-full shadow-md transition-all"
                            aria-label="Previous image"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </motion.button>

                        <motion.button
                            onClick={goToNextImage}
                            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm hover:bg-white dark:hover:bg-gray-700 p-2 rounded-full shadow-md transition-all"
                            aria-label="Next image"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <ChevronRight className="w-4 h-4" />
                        </motion.button>
                    </>
                )}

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

            {/* Image Thumbnails - Show for multiple images */}
            {images.length > 1 && (
                <motion.div
                    className="mt-2 flex gap-2 overflow-x-auto pb-2 scrollbar-hide"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    {images.map((img, idx) => (
                        <motion.button
                            key={idx}
                            onClick={(e) => goToImage(idx, e)}
                            className={`flex-shrink-0 relative w-12 h-12 rounded-md overflow-hidden border-2 transition-all ${
                                currentImageIndex === idx
                                    ? 'border-primary ring-1 ring-primary'
                                    : 'border-transparent hover:border-gray-300'
                            }`}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Image
                                src={img.thumbnail}
                                alt={`Thumbnail ${idx + 1}`}
                                fill
                                className="object-cover object-center"
                                sizes="48px"
                                quality={60}
                            />
                        </motion.button>
                    ))}
                </motion.div>
            )}

            {/* Product Info */}
            <motion.div
                className="mt-4 flex justify-between"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
            >
                <div className="flex-1 min-w-0">
                    <h3 className="text-sm text-gray-700 dark:text-gray-300 truncate">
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
                            {product.rating} ({product.numReviews})
                        </span>
                    </div>
                </div>

                {/* Price */}
                <motion.p
                    className="text-sm font-medium text-gray-900 dark:text-white ml-2 flex-shrink-0"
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
