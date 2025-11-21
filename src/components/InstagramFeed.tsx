'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface InstagramPost {
    id: string;
    media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL';
    media_url?: string;
    thumbnail_url?: string;
    caption?: string;
    timestamp: string;
    permalink?: string;
}

export default function InstagramFeed() {
    const [posts, setPosts] = useState<InstagramPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [useEmbed, setUseEmbed] = useState(true);

    useEffect(() => {
        fetchInstagramPosts();
    }, []);

    const fetchInstagramPosts = async () => {
        try {
            setLoading(true);
            const response = await fetch('/api/instagram/feed');

            if (!response.ok) {
                // Fallback to embedded widget
                setUseEmbed(true);
                setLoading(false);
                return;
            }

            const data = await response.json();
            setPosts(data.posts || []);
            setUseEmbed(false);
            setError(null);
        } catch (err) {
            console.error('Failed to fetch Instagram posts:', err);
            // Fallback to embedded widget
            setUseEmbed(true);
            setError(null);
        } finally {
            setLoading(false);
        }
    };

    // Embedded Instagram feed using iframe
    if (useEmbed) {
        return (
            <motion.section
                className="py-12 bg-gray-50 dark:bg-gray-800"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
            >
                <div className="container mx-auto px-4">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-serif font-bold text-gray-900 dark:text-white mb-2">
                            Follow Us on Instagram
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400">
                            @molyofficial
                        </p>
                    </div>

                    <div className="max-w-6xl mx-auto">
                        {/* Instagram Embed Widget */}
                        <div
                            className="instagram-feed"
                            style={{
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                minHeight: '600px',
                                backgroundColor: 'white',
                                borderRadius: '8px',
                                overflow: 'hidden',
                                border: '1px solid #e5e7eb',
                            }}
                        >
                            {/* Static fallback while API loads */}
                            {loading && (
                                <div className="text-center">
                                    <div className="inline-block">
                                        <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                                        >
                                            <div className="w-12 h-12 border-4 border-purple-200 border-t-purple-600 rounded-full" />
                                        </motion.div>
                                        <p className="mt-4 text-gray-600">Loading Instagram Feed...</p>
                                    </div>
                                </div>
                            )}

                            {/* Instagram embed script will render here */}
                            {!loading && (
                                <div className="text-center text-gray-600 p-8">
                                    <p className="mb-4">
                                        Visit our Instagram profile to see our latest posts
                                    </p>
                                    <a
                                        href="https://instagram.com/molyofficial"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-block px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors font-medium"
                                        aria-label="Visit Moly on Instagram"
                                    >
                                        View on Instagram →
                                    </a>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Call to Action */}
                    <div className="text-center mt-8">
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            Stay updated with the latest fashion trends, new collections, and exclusive offers
                        </p>
                    </div>
                </div>
            </motion.section>
        );
    }

    // API-fetched Instagram posts gallery
    return (
        <motion.section
            className="py-12 bg-gray-50 dark:bg-gray-800"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
        >
            <div className="container mx-auto px-4">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-serif font-bold text-gray-900 dark:text-white mb-2">
                        Follow Us on Instagram
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                        @molyofficial
                    </p>
                </div>

                {error && (
                    <motion.div
                        className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-8 text-center text-red-600 dark:text-red-400"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        Failed to load Instagram posts. Please try again later.
                    </motion.div>
                )}

                {/* Gallery Grid */}
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {posts.map((post, index) => (
                            <motion.a
                                key={post.id}
                                href={post.permalink || '#'}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="relative group overflow-hidden rounded-lg aspect-square bg-gray-200 dark:bg-gray-700"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1, duration: 0.3 }}
                                viewport={{ once: true }}
                                whileHover={{ scale: 1.05 }}
                            >
                                {/* Image */}
                                {post.media_type === 'VIDEO' && post.thumbnail_url ? (
                                    <img
                                        src={post.thumbnail_url}
                                        alt={`Instagram post ${index + 1}`}
                                        className="w-full h-full object-cover"
                                    />
                                ) : post.media_url ? (
                                    <img
                                        src={post.media_url}
                                        alt={`Instagram post ${index + 1}`}
                                        className="w-full h-full object-cover"
                                    />
                                ) : null}

                                {/* Overlay on hover */}
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <div className="text-center text-white">
                                        <span className="text-2xl">♥</span>
                                        <p className="text-sm mt-2">View on Instagram</p>
                                    </div>
                                </div>

                                {/* Video badge */}
                                {post.media_type === 'VIDEO' && (
                                    <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs font-medium">
                                        ▶ VIDEO
                                    </div>
                                )}

                                {post.media_type === 'CAROUSEL' && (
                                    <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs font-medium">
                                        ⧉ CAROUSEL
                                    </div>
                                )}
                            </motion.a>
                        ))}
                    </div>
                </div>

                {/* Call to Action */}
                <div className="text-center mt-8">
                    <a
                        href="https://instagram.com/molyofficial"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors font-medium"
                        aria-label="Follow Moly on Instagram"
                    >
                        Follow Us on Instagram →
                    </a>
                </div>
            </div>
        </motion.section>
    );
}
