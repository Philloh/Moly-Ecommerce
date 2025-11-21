// Curated list of high-quality women's fashion photos from Unsplash
// These are diverse models, high-res, royalty-free images
const WOMEN_FASHION_QUERIES = [
    'women fashion dress elegant',
    'women clothing style outfit',
    'women accessories fashion',
    'women casual wear modern',
    'women formal dress gala',
    'women streetwear fashion',
    'women luxury clothing',
    'women summer fashion',
    'women winter fashion',
    'women athleisure',
    'women business casual',
    'women evening wear',
];

interface UnsplashImage {
    id: string;
    url?: string;
    description?: string | null;
    alt_description?: string | null;
    user?: {
        name: string;
    };
    links?: {
        download: string;
    };
    urls: {
        raw: string;
        full: string;
        regular: string;
        small: string;
        thumb: string;
    };
}

interface OptimizedImage {
    id: string;
    url: string;
    thumbnail: string;
    alt: string;
    credit: string;
    downloadUrl: string;
}

/**
 * Fetch high-quality women's fashion images from Unsplash
 */
export async function fetchFashionImages(
    limit: number = 100
): Promise<OptimizedImage[]> {
    try {
        const apiKey = process.env.UNSPLASH_ACCESS_KEY;
        if (!apiKey) {
            console.error('UNSPLASH_ACCESS_KEY not found in environment variables');
            return [];
        }

        const images: OptimizedImage[] = [];
        const imagesPerQuery = Math.ceil(limit / WOMEN_FASHION_QUERIES.length);

        for (const query of WOMEN_FASHION_QUERIES) {
            if (images.length >= limit) break;

            const params = new URLSearchParams({
                query,
                page: '1',
                per_page: imagesPerQuery.toString(),
                orientation: 'portrait',
                content_filter: 'high',
                order_by: 'relevant',
            });

            const response = await fetch(
                `https://api.unsplash.com/search/photos?${params}`,
                {
                    headers: {
                        Authorization: `Client-ID ${apiKey}`,
                    },
                }
            );

            if (!response.ok) {
                console.error(`Unsplash API error for query "${query}":`, response.status);
                continue;
            }

            const data = await response.json() as { results: UnsplashImage[] };
            const results = data.results || [];

            for (const photo of results) {
                if (images.length >= limit) break;

                const optimizedImage: OptimizedImage = {
                    id: photo.id,
                    url: `${photo.urls.regular}?w=800&q=80&auto=format`,
                    thumbnail: `${photo.urls.small}?w=300&q=60&auto=format`,
                    alt: photo.description || photo.alt_description || 'Fashion product image',
                    credit: photo.user?.name || 'Unsplash',
                    downloadUrl: `${photo.urls.full}?w=1920&q=90&auto=format`,
                };

                images.push(optimizedImage);
            }
        }

        return images;
    } catch (error) {
        console.error('Error fetching images from Unsplash:', error);
        return [];
    }
}

/**
 * Generate optimized image URLs for different screen sizes
 */
export function generateResponsiveImages(baseUrl: string) {
    return {
        mobile: `${baseUrl}?w=400&q=70&auto=format&fit=crop`,
        tablet: `${baseUrl}?w=600&q=75&auto=format&fit=crop`,
        desktop: `${baseUrl}?w=800&q=80&auto=format&fit=crop`,
        highRes: `${baseUrl}?w=1200&q=85&auto=format&fit=crop`,
    };
}

/**
 * Optimize image for web delivery
 */
export function optimizeImageUrl(
    unsplashUrl: string,
    width: number = 800,
    quality: number = 80
): string {
    // Unsplash provides automatic optimization, but we can customize it
    return `${unsplashUrl}?w=${width}&q=${quality}&auto=format&fit=crop`;
}

/**
 * Convert image URL to next/image compatible format with blur placeholder
 */
export function getImageWithBlur(
    imageUrl: string
): {
    src: string;
    blurDataURL: string;
} {
    return {
        src: imageUrl,
        // Unsplash provides a small thumbnail version we can use as blur placeholder
        blurDataURL: imageUrl.replace(/w=\d+/, 'w=10').replace(/q=\d+/, 'q=20'),
    };
}

/**
 * Batch fetch multiple images with error handling
 */
export async function fetchMultipleImages(
    queries: string[],
    perQuery: number = 5
): Promise<OptimizedImage[]> {
    const results: OptimizedImage[] = [];
    const apiKey = process.env.UNSPLASH_ACCESS_KEY;

    if (!apiKey) {
        console.error('UNSPLASH_ACCESS_KEY not found');
        return [];
    }

    const promises = queries.map(async (query) => {
        try {
            const params = new URLSearchParams({
                query,
                page: '1',
                per_page: perQuery.toString(),
                orientation: 'portrait',
            });

            const response = await fetch(
                `https://api.unsplash.com/search/photos?${params}`,
                {
                    headers: {
                        Authorization: `Client-ID ${apiKey}`,
                    },
                }
            );

            if (!response.ok) {
                console.error(`Error fetching images for query "${query}":`, response.status);
                return [];
            }

            const data = await response.json() as { results: UnsplashImage[] };
            return data.results || [];
        } catch (error: any) {
            console.error(`Error fetching images for query "${query}":`, error);
            return [];
        }
    });

    const responses = await Promise.all(promises);

    for (const photoList of responses) {
        for (const photo of photoList) {
            results.push({
                id: photo.id,
                url: `${photo.urls.regular}?w=800&q=80&auto=format`,
                thumbnail: `${photo.urls.small}?w=300&q=60&auto=format`,
                alt: photo.description ?? photo.alt_description ?? 'Fashion image',
                credit: photo.user?.name || 'Unsplash',
                downloadUrl: `${photo.urls.full}?w=1920&q=90&auto=format`,
            });
        }
    }

    return results;
}

export default {
    fetchFashionImages,
    generateResponsiveImages,
    optimizeImageUrl,
    getImageWithBlur,
    fetchMultipleImages,
};
