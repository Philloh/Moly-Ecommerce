import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

interface UXFeedback {
    userAgent: string;
    timestamp: string;
    rating: number;
    category: string;
    feedback: string;
    device: 'mobile' | 'tablet' | 'desktop';
    viewportWidth: number;
}

// Get path to store feedback (in-memory or file-based)
function getFeedbackFilePath() {
    const dataDir = path.join(process.cwd(), 'data');
    if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
    }
    return path.join(dataDir, 'ux-feedback.json');
}

export async function POST(request: NextRequest) {
    try {
        const body: UXFeedback = await request.json();

        // Validate feedback
        if (!body.feedback || body.rating === 0 || !body.category) {
            return NextResponse.json(
                { error: 'Invalid feedback data' },
                { status: 400 }
            );
        }

        // Sanitize feedback text
        const sanitizedFeedback = {
            ...body,
            feedback: body.feedback.slice(0, 1000), // Limit to 1000 chars
            timestamp: new Date().toISOString(),
            id: `${Date.now()}-${Math.random().toString(36).substring(7)}`,
        };

        // Store feedback
        const feedbackFile = getFeedbackFilePath();
        let feedbackList: (typeof sanitizedFeedback)[] = [];

        if (fs.existsSync(feedbackFile)) {
            try {
                const existingData = fs.readFileSync(feedbackFile, 'utf-8');
                feedbackList = JSON.parse(existingData);
            } catch (e) {
                feedbackList = [];
            }
        }

        feedbackList.push(sanitizedFeedback);

        // Keep only last 1000 records to manage file size
        if (feedbackList.length > 1000) {
            feedbackList = feedbackList.slice(-1000);
        }

        fs.writeFileSync(feedbackFile, JSON.stringify(feedbackList, null, 2));

        // Log analytics event
        console.log(`[UX Feedback] ${body.category} - Rating: ${body.rating}/5 - Device: ${body.device}`);

        return NextResponse.json(
            {
                success: true,
                message: 'Feedback received, thank you!',
                feedbackId: sanitizedFeedback.id,
            },
            { status: 200 }
        );
    } catch (error) {
        console.error('Error processing feedback:', error);
        return NextResponse.json(
            { error: 'Failed to submit feedback' },
            { status: 500 }
        );
    }
}

// GET endpoint to retrieve feedback analytics (for admin dashboard)
export async function GET(request: NextRequest) {
    try {
        // Verify admin access (implement proper auth in production)
        const authHeader = request.headers.get('authorization');
        if (!authHeader?.startsWith('Bearer ')) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            );
        }

        const feedbackFile = getFeedbackFilePath();
        if (!fs.existsSync(feedbackFile)) {
            return NextResponse.json({ feedback: [], stats: {} });
        }

        const feedbackList: UXFeedback[] = JSON.parse(
            fs.readFileSync(feedbackFile, 'utf-8')
        );

        // Calculate stats
        const stats = {
            total: feedbackList.length,
            avgRating: (feedbackList.reduce((sum, f) => sum + f.rating, 0) / feedbackList.length).toFixed(2),
            byCategory: feedbackList.reduce((acc, f) => {
                acc[f.category] = (acc[f.category] || 0) + 1;
                return acc;
            }, {} as Record<string, number>),
            byDevice: feedbackList.reduce((acc, f) => {
                acc[f.device] = (acc[f.device] || 0) + 1;
                return acc;
            }, {} as Record<string, number>),
        };

        return NextResponse.json({
            feedback: feedbackList.slice(-50), // Last 50 entries
            stats,
        });
    } catch (error) {
        console.error('Error retrieving feedback:', error);
        return NextResponse.json(
            { error: 'Failed to retrieve feedback' },
            { status: 500 }
        );
    }
}
