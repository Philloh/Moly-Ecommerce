import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

const STRIPE_CONFIG = {
    currency: 'usd',
    successUrl: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancelUrl: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/checkout/cancel`,
};

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { items, userId, email, shippingAddress } = body;

        // Validate input
        if (!items || !Array.isArray(items) || items.length === 0) {
            return NextResponse.json(
                { error: 'Invalid items' },
                { status: 400 }
            );
        }

        if (!userId || !email) {
            return NextResponse.json(
                { error: 'User ID and email required' },
                { status: 400 }
            );
        }

        // Calculate totals and create line items
        const lineItems = items.map((item: any) => ({
            price_data: {
                currency: STRIPE_CONFIG.currency,
                product_data: {
                    name: item.name,
                    description: `Product ID: ${item.productId}`,
                    images: item.image ? [item.image] : [],
                    metadata: {
                        productId: item.productId,
                    },
                },
                unit_amount: Math.round(item.price * 100),
            },
            quantity: item.quantity,
        }));

        // Create Stripe checkout session
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: lineItems,
            mode: 'payment',
            success_url: STRIPE_CONFIG.successUrl,
            cancel_url: STRIPE_CONFIG.cancelUrl,
            customer_email: email,
            metadata: {
                userId: userId,
                shippingAddress: JSON.stringify(shippingAddress || {}),
            },
        });

        return NextResponse.json(
            {
                sessionId: session.id,
                url: session.url,
            },
            { status: 200 }
        );
    } catch (error: any) {
        console.error('Checkout session error:', error);

        return NextResponse.json(
            {
                error: error.message || 'Failed to create checkout session',
            },
            { status: 500 }
        );
    }
}
