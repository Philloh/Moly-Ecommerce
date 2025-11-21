import { useEffect, useState } from 'react';

interface OptimizedImage {
    id: string;
    url: string;
    thumbnail: string;
    alt: string;
    credit: string;
    downloadUrl: string;
}

interface UseFashionImagesReturn {
    images: OptimizedImage[];
    loading: boolean;
    error: string | null;
    refetch: () => Promise<void>;
}

/**
 * Hook to fetch and cache fashion images from API
 * Uses localStorage for client-side caching
 */
export function useFashionImages(limit: number = 100, query?: string): UseFashionImagesReturn {
    const [images, setImages] = useState<OptimizedImage[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const cacheKey = `fashion-images-${limit}-${query || 'default'}`;
    const cacheTimeKey = `${cacheKey}-time`;
    const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

    const fetchImages = async () => {
        try {
            setLoading(true);
            setError(null);

            // Check cache first
            const cachedData = localStorage.getItem(cacheKey);
            const cachedTime = localStorage.getItem(cacheTimeKey);
            const now = Date.now();

            if (
                cachedData &&
                cachedTime &&
                now - parseInt(cachedTime) < CACHE_DURATION
            ) {
                setImages(JSON.parse(cachedData));
                setLoading(false);
                return;
            }

            // Fetch from API
            const params = new URLSearchParams({
                limit: limit.toString(),
            });

            if (query) {
                params.append('query', query);
            }

            const response = await fetch(`/api/images/fashion?${params}`);

            if (!response.ok) {
                throw new Error(`API error: ${response.status}`);
            }

            const data = await response.json();

            if (data.images && data.images.length > 0) {
                // Cache the results
                localStorage.setItem(cacheKey, JSON.stringify(data.images));
                localStorage.setItem(cacheTimeKey, now.toString());
                setImages(data.images);
            } else {
                setError('No images found');
            }
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Unknown error';
            setError(`Failed to fetch images: ${errorMessage}`);
            console.error('Error fetching images:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchImages();
    }, [limit, query]);

    return {
        images,
        loading,
        error,
        refetch: fetchImages,
    };
}

/**
 * Hook to get responsive image URLs
 */
export function useResponsiveImages(baseUrl: string) {
    return {
        mobile: `${baseUrl}?w=400&q=70&auto=format&fit=crop`,
        tablet: `${baseUrl}?w=600&q=75&auto=format&fit=crop`,
        desktop: `${baseUrl}?w=800&q=80&auto=format&fit=crop`,
        highRes: `${baseUrl}?w=1200&q=85&auto=format&fit=crop`,
    };
}

/**
 * Hook for image optimization and progressive loading
 */
export function useImageOptimization(imageUrl: string | null) {
    const [blur, setBlur] = useState<string | null>(null);

    useEffect(() => {
        if (!imageUrl) return;

        // Generate blur placeholder
        const blurUrl = imageUrl.includes('?')
            ? imageUrl.replace(/w=\d+/, 'w=10').replace(/q=\d+/, 'q=20')
            : `${imageUrl}?w=10&q=20`;

        setBlur(blurUrl);
    }, [imageUrl]);

    return {
        url: imageUrl,
        blurDataURL: blur,
        responsive: useResponsiveImages(imageUrl || ''),
    };
}
