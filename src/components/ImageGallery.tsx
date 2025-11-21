'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

interface ImageGalleryProps {
    images: string[];
    productName: string;
    onImageChange?: (index: number) => void;
}

export default function ImageGallery({
    images,
    productName,
    onImageChange,
}: ImageGalleryProps) {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);

    const handleSelectImage = (index: number) => {
        setSelectedIndex(index);
        onImageChange?.(index);
    };

    const goToNext = () => {
        const newIndex = (selectedIndex + 1) % images.length;
        handleSelectImage(newIndex);
    };

    const goToPrevious = () => {
        const newIndex = (selectedIndex - 1 + images.length) % images.length;
        handleSelectImage(newIndex);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowRight') goToNext();
        if (e.key === 'ArrowLeft') goToPrevious();
        if (e.key === 'Escape') setIsLightboxOpen(false);
    };

    return (
        <div className="space-y-4" onKeyDown={handleKeyDown} tabIndex={0}>
            {/* Main Image */}
            <motion.div
                className="relative aspect-w-3 aspect-h-4 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
            >
                <AnimatePresence mode="wait">
                    <motion.div
                        key={selectedIndex}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className="relative w-full h-full"
                    >
                        <Image
                            src={images[selectedIndex]}
                            alt={`${productName} - View ${selectedIndex + 1}`}
                            fill
                            className="object-cover object-center"
                            priority
                            quality={85}
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 70vw, 50vw"
                        />
                    </motion.div>
                </AnimatePresence>

                {/* Navigation Arrows */}
                {images.length > 1 && (
                    <>
                        <motion.button
                            onClick={goToPrevious}
                            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm hover:bg-white dark:bg-gray-800/90 dark:hover:bg-gray-700 p-3 rounded-full shadow-lg transition-all z-10"
                            aria-label="Previous image"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </motion.button>

                        <motion.button
                            onClick={goToNext}
                            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm hover:bg-white dark:bg-gray-800/90 dark:hover:bg-gray-700 p-3 rounded-full shadow-lg transition-all z-10"
                            aria-label="Next image"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <ChevronRight className="w-5 h-5" />
                        </motion.button>
                    </>
                )}

                {/* Image Counter & Fullscreen Button */}
                <div className="absolute bottom-4 right-4 flex items-center gap-2 z-10">
                    {images.length > 1 && (
                        <div className="bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full text-white text-sm font-medium">
                            {selectedIndex + 1} / {images.length}
                        </div>
                    )}
                    <motion.button
                        onClick={() => setIsLightboxOpen(true)}
                        className="bg-white/90 backdrop-blur-sm hover:bg-white dark:bg-gray-800/90 dark:hover:bg-gray-700 p-2 rounded-full shadow-lg transition-all"
                        aria-label="View fullscreen"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Maximize2 className="w-5 h-5" />
                    </motion.button>
                </div>
            </motion.div>

            {/* Thumbnail Strip */}
            {images.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                    {images.map((image, idx) => (
                        <motion.button
                            key={idx}
                            onClick={() => handleSelectImage(idx)}
                            className={`flex-shrink-0 relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                                selectedIndex === idx
                                    ? 'border-primary ring-2 ring-primary'
                                    : 'border-gray-300 dark:border-gray-600 hover:border-primary'
                            }`}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Image
                                src={image}
                                alt={`Thumbnail ${idx + 1}`}
                                fill
                                className="object-cover object-center"
                                sizes="64px"
                                quality={60}
                                loading="lazy"
                            />
                        </motion.button>
                    ))}
                </div>
            )}

            {/* Fullscreen Lightbox Modal */}
            <AnimatePresence>
                {isLightboxOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsLightboxOpen(false)}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="relative w-full max-w-4xl aspect-w-3 aspect-h-4 bg-black rounded-lg overflow-hidden"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Image
                                src={images[selectedIndex]}
                                alt={`${productName} - Fullscreen`}
                                fill
                                className="object-contain"
                                priority
                                quality={90}
                                sizes="(max-width: 1280px) 100vw, 1280px"
                            />

                            {/* Close Button */}
                            <motion.button
                                onClick={() => setIsLightboxOpen(false)}
                                className="absolute top-4 right-4 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg z-10"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                aria-label="Close fullscreen"
                            >
                                <span className="text-2xl">×</span>
                            </motion.button>

                            {/* Navigation in Lightbox */}
                            {images.length > 1 && (
                                <>
                                    <motion.button
                                        onClick={goToPrevious}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg z-10"
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.95 }}
                                        aria-label="Previous image"
                                    >
                                        <ChevronLeft className="w-6 h-6" />
                                    </motion.button>

                                    <motion.button
                                        onClick={goToNext}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg z-10"
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.95 }}
                                        aria-label="Next image"
                                    >
                                        <ChevronRight className="w-6 h-6" />
                                    </motion.button>

                                    {/* Counter in Lightbox */}
                                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-sm px-4 py-2 rounded-full text-white font-medium">
                                        {selectedIndex + 1} / {images.length}
                                    </div>
                                </>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
