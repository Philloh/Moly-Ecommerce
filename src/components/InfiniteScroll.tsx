'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';

interface InfiniteScrollProps {
    onLoadMore: () => void;
    hasMore: boolean;
    isLoading: boolean;
    children: React.ReactNode;
}

export default function InfiniteScroll({
    onLoadMore,
    hasMore,
    isLoading,
    children,
}: InfiniteScrollProps) {
    const observerTarget = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    const handleObserve = useCallback(
        (entries: IntersectionObserverEntry[]) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting && hasMore && !isLoading) {
                    setIsVisible(true);
                    onLoadMore();
                }
            });
        },
        [hasMore, isLoading, onLoadMore]
    );

    useEffect(() => {
        const observer = new IntersectionObserver(handleObserve, {
            root: null,
            rootMargin: '100px',
            threshold: 0.1,
        });

        if (observerTarget.current) {
            observer.observe(observerTarget.current);
        }

        return () => {
            if (observerTarget.current) {
                observer.unobserve(observerTarget.current);
            }
        };
    }, [handleObserve]);

    return (
        <>
            {children}

            {/* Loading indicator */}
            {isLoading && (
                <motion.div
                    className="flex justify-center items-center py-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                >
                    <div className="flex space-x-2">
                        {[0, 1, 2].map((i) => (
                            <motion.div
                                key={i}
                                className="w-2 h-2 bg-primary rounded-full"
                                animate={{ y: [0, -10, 0] }}
                                transition={{
                                    duration: 1,
                                    delay: i * 0.2,
                                    repeat: Infinity,
                                }}
                            />
                        ))}
                    </div>
                </motion.div>
            )}

            {/* Intersection observer target */}
            <div ref={observerTarget} className="py-8" aria-label="Load more content" />

            {/* End of list message */}
            {!hasMore && !isLoading && (
                <motion.div
                    className="text-center py-8 text-gray-500 dark:text-gray-400"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                >
                    <p>No more products to load</p>
                </motion.div>
            )}
        </>
    );
}
