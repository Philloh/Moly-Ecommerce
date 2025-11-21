import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function GET(
    request: NextRequest,
    { params }: { params: { userId: string } }
) {
    try {
        const userId = params.userId;

        if (!userId) {
            return NextResponse.json(
                { error: 'User ID required' },
                { status: 400 }
            );
        }

        // Search for customer by metadata
        const customers = await stripe.customers.list({
            limit: 1,
            expand: ['data.subscriptions'],
        });

        const customerData = customers.data.find(
            (customer: any) => customer.metadata?.userId === userId
        );

        if (!customerData || !customerData.subscriptions?.data?.length) {
            return NextResponse.json(
                {
                    hasSubscription: false,
                    subscription: null,
                },
                { status: 200 }
            );
        }

        const subscription = customerData.subscriptions.data[0] as any;

        return NextResponse.json(
            {
                hasSubscription: subscription.status === 'active',
                subscription: {
                    id: subscription.id,
                    customerId: subscription.customer,
                    plan: subscription.items.data[0]?.plan?.id,
                    status: subscription.status,
                    currentPeriodStart: new Date(
                        subscription.current_period_start * 1000
                    ).toISOString(),
                    currentPeriodEnd: new Date(
                        subscription.current_period_end * 1000
                    ).toISOString(),
                    cancelAtPeriodEnd: subscription.cancel_at_period_end,
                    metadata: subscription.metadata,
                },
            },
            { status: 200 }
        );
    } catch (error: any) {
        console.error('Get subscription error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to fetch subscription' },
            { status: 500 }
        );
    }
}
