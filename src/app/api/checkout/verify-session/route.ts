import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { sessionId } = body;

        if (!sessionId) {
            return NextResponse.json({ error: 'Session ID required' }, { status: 400 });
        }

        // Retrieve session from Stripe
        const session = await stripe.checkout.sessions.retrieve(sessionId);

        if (!session) {
            return NextResponse.json({ error: 'Session not found' }, { status: 404 });
        }

        // Retrieve line items
        const lineItems = await stripe.checkout.sessions.listLineItems(sessionId);

        const sessionData = session as any;
        
        return NextResponse.json({
            orderId: session.client_reference_id || 'N/A',
            sessionId: session.id,
            email: session.customer_email || 'N/A',
            paymentStatus: session.payment_status,
            totalAmount: session.amount_total || 0,
            currency: session.currency,
            createdAt: new Date(session.created * 1000).toISOString(),
            items: lineItems.data.map((item: any) => ({
                name: item.description || 'Product',
                quantity: item.quantity,
                price: (item.price?.unit_amount || 0) / 100,
            })),
            shippingAddress: {
                name: sessionData.shipping_details?.name || '',
                address: sessionData.shipping_details?.address?.line1 || '',
                city: sessionData.shipping_details?.address?.city || '',
                state: sessionData.shipping_details?.address?.state || '',
                zip: sessionData.shipping_details?.address?.postal_code || '',
                country: sessionData.shipping_details?.address?.country || '',
            },
        });
    } catch (error: any) {
        console.error('Verify session error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to verify session' },
            { status: 500 }
        );
    }
}
