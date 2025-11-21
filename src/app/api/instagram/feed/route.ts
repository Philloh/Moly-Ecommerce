import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
    try {
        const instagramAccessToken = process.env.INSTAGRAM_ACCESS_TOKEN;
        const instagramBusinessAccountId = process.env.INSTAGRAM_BUSINESS_ACCOUNT_ID;

        if (!instagramAccessToken || !instagramBusinessAccountId) {
            // Return empty response if credentials not configured
            return NextResponse.json(
                { posts: [], message: 'Instagram not configured' },
                { status: 200 }
            );
        }

        // Fetch recent media from Instagram Business Account
        const apiUrl = `https://graph.instagram.com/${instagramBusinessAccountId}/media`;
        const params = new URLSearchParams({
            fields: 'id,media_type,media_url,thumbnail_url,caption,timestamp,permalink',
            access_token: instagramAccessToken,
            limit: '9',
        });

        const response = await fetch(`${apiUrl}?${params}`, {
            method: 'GET',
            headers: {
                'User-Agent': 'Moly-Bot/1.0',
            },
        });

        if (!response.ok) {
            console.error('Instagram API error:', response.statusText);
            return NextResponse.json(
                { posts: [], error: 'Failed to fetch Instagram posts' },
                { status: 200 }
            );
        }

        const data = await response.json();

        return NextResponse.json(
            {
                posts: data.data || [],
                success: true,
            },
            {
                status: 200,
                headers: {
                    'Cache-Control': 'public, max-age=3600', // Cache for 1 hour
                },
            }
        );
    } catch (error) {
        console.error('Error fetching Instagram posts:', error);
        return NextResponse.json(
            { posts: [], error: 'Server error' },
            { status: 200 } // Return 200 to allow fallback UI to render
        );
    }
}
