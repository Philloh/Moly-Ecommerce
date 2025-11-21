import { NextRequest, NextResponse } from 'next/server';
import { fetchFashionImages, fetchMultipleImages } from '@/utils/unsplashService';

/**
 * GET /api/images/fashion
 * Fetch high-quality women's fashion images from Unsplash
 */
export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const limit = parseInt(searchParams.get('limit') || '100');
        const query = searchParams.get('query');

        let images;

        if (query) {
            // Custom query search
            const queries = query.split(',').map((q) => q.trim());
            images = await fetchMultipleImages(queries);
        } else {
            // Default women's fashion images
            images = await fetchFashionImages(limit);
        }

        if (!images || images.length === 0) {
            return NextResponse.json(
                { error: 'No images found', images: [] },
                { status: 200 }
            );
        }

        return NextResponse.json(
            {
                success: true,
                count: images.length,
                images,
            },
            {
                headers: {
                    'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
                },
            }
        );
    } catch (error) {
        console.error('Error fetching images:', error);
        return NextResponse.json(
            { error: 'Failed to fetch images', images: [] },
            { status: 500 }
        );
    }
}
