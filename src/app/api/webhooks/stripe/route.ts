import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(request: NextRequest) {
    try {
        const body = await request.text();
        const sig = request.headers.get('stripe-signature');

        if (!sig || !webhookSecret) {
            return NextResponse.json(
                { error: 'Missing signature or webhook secret' },
                { status: 400 }
            );
        }

        let event: Stripe.Event;

        try {
            event = stripe.webhooks.constructEvent(body, sig, webhookSecret);
        } catch (err: any) {
            console.error('Webhook verification failed:', err.message);
            return NextResponse.json(
                { error: 'Webhook verification failed' },
                { status: 400 }
            );
        }

        // Handle different event types
        switch (event.type) {
            case 'checkout.session.completed': {
                const session = event.data.object as Stripe.Checkout.Session;
                console.log('Checkout session completed:', session.id);

                // Handle successful payment
                // Update order status to 'paid'
                // Send confirmation email
                // Activate subscription if applicable

                if (session.mode === 'payment') {
                    // Handle one-time payment
                    console.log('Payment completed for session:', session.id);
                }

                if (session.mode === 'subscription') {
                    // Handle subscription creation
                    console.log('Subscription created for session:', session.id);
                }

                break;
            }

            case 'invoice.payment_succeeded': {
                const invoice = event.data.object as Stripe.Invoice;
                console.log('Invoice payment succeeded:', invoice.id);

                // Update subscription status
                // Send invoice email
                // Apply subscription benefits

                break;
            }

            case 'customer.subscription.deleted': {
                const subscription = event.data.object as Stripe.Subscription;
                console.log('Subscription deleted:', subscription.id);

                // Remove VIP benefits
                // Update subscription record
                // Send cancellation confirmation

                break;
            }

            case 'customer.subscription.updated': {
                const subscription = event.data.object as Stripe.Subscription;
                console.log('Subscription updated:', subscription.id);

                // Update subscription status
                // Handle plan changes

                break;
            }

            case 'invoice.payment_failed': {
                const invoice = event.data.object as Stripe.Invoice;
                console.log('Invoice payment failed:', invoice.id);

                // Send payment failed notification
                // Update subscription status to past_due

                break;
            }

            default:
                console.log(`Unhandled event type: ${event.type}`);
        }

        return NextResponse.json({ received: true }, { status: 200 });
    } catch (error: any) {
        console.error('Webhook error:', error);
        return NextResponse.json(
            { error: error.message || 'Webhook processing failed' },
            { status: 500 }
        );
    }
}
