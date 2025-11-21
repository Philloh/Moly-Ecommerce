import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

const SUBSCRIPTION_PLANS = {
    vip_monthly: {
        priceId: process.env.STRIPE_VIP_MONTHLY_PRICE_ID || 'price_vip_monthly',
        name: 'VIP Monthly',
        price: 9900,
        interval: 'month',
    },
    vip_annual: {
        priceId: process.env.STRIPE_VIP_ANNUAL_PRICE_ID || 'price_vip_annual',
        name: 'VIP Annual',
        price: 99900,
        interval: 'year',
    },
};

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { plan, email, userId } = body;

        if (!plan || !['vip_monthly', 'vip_annual'].includes(plan)) {
            return NextResponse.json(
                { error: 'Invalid subscription plan' },
                { status: 400 }
            );
        }

        if (!email || !userId) {
            return NextResponse.json(
                { error: 'Email and userId required' },
                { status: 400 }
            );
        }

        const planConfig = SUBSCRIPTION_PLANS[plan as keyof typeof SUBSCRIPTION_PLANS];

        // Create Stripe checkout session for subscription
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [
                {
                    price: planConfig.priceId,
                    quantity: 1,
                },
            ],
            mode: 'subscription',
            success_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/subscription/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/subscription/cancel`,
            customer_email: email,
            metadata: {
                userId,
                plan,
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
        console.error('Subscription creation error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to create subscription' },
            { status: 500 }
        );
    }
}
