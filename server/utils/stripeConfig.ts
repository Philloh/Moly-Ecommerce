// Stripe configuration constants and utilities
// Note: Stripe client initialized in API routes

// Stripe configuration constants
export const STRIPE_CONFIG = {
    // API Keys (public key is accessed via NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
    publishableKey: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!,
    secretKey: process.env.STRIPE_SECRET_KEY!,

    // Webhook endpoint
    webhookSecret: process.env.STRIPE_WEBHOOK_SECRET!,

    // Success/Failure URLs
    successUrl: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancelUrl: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/checkout/cancel`,

    // Currency (USD)
    currency: 'usd',

    // Subscription plans
    subscriptionPlans: {
        vip_monthly: {
            id: 'price_vip_monthly',
            name: 'VIP Monthly',
            amount: 99 * 100, // $99.00 in cents
            interval: 'month',
            description: 'Monthly VIP membership with exclusive deals',
            features: [
                '15% discount on all products',
                'Free shipping on orders',
                'Early access to sales',
                'Exclusive member-only items',
                'Priority customer support',
            ],
        },
        vip_annual: {
            id: 'price_vip_annual',
            name: 'VIP Annual',
            amount: 999 * 100, // $999.00 in cents (saves $189)
            interval: 'year',
            description: 'Annual VIP membership with exclusive deals',
            features: [
                '20% discount on all products',
                'Free shipping on all orders',
                'Early access to sales',
                'Exclusive member-only items',
                'Priority customer support',
                '2 free gift wrappings per year',
            ],
        },
    },

    // Product metadata
    products: {
        productMetadata: (productId: string) => ({
            productId,
            source: 'moly-ecommerce',
        }),
        subscriptionMetadata: (userId: string) => ({
            userId,
            source: 'moly-ecommerce',
            type: 'vip_membership',
        }),
    },
};

// Validate Stripe configuration
export function validateStripeConfig(): boolean {
    const required = [
        'STRIPE_SECRET_KEY',
        'NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY',
        'STRIPE_WEBHOOK_SECRET',
    ];

    const missing = required.filter((key) => !process.env[key]);

    if (missing.length > 0) {
        console.error(
            'Missing Stripe configuration:',
            missing.join(', ')
        );
        return false;
    }

    return true;
}

// Stripe test card numbers for testing
export const TEST_CARDS = {
    // Successful payment
    SUCCESS: {
        number: '4242 4242 4242 4242',
        exp_month: 12,
        exp_year: 2025,
        cvc: '123',
        description: 'Visa (Success)',
    },

    // Card declined
    DECLINE: {
        number: '4000 0000 0000 0002',
        exp_month: 12,
        exp_year: 2025,
        cvc: '123',
        description: 'Visa (Decline)',
    },

    // Insufficient funds
    INSUFFICIENT_FUNDS: {
        number: '4000 0000 0000 9995',
        exp_month: 12,
        exp_year: 2025,
        cvc: '123',
        description: 'Visa (Insufficient Funds)',
    },

    // Lost card
    LOST_CARD: {
        number: '5555 5555 5555 4444',
        exp_month: 12,
        exp_year: 2025,
        cvc: '123',
        description: 'Mastercard (Lost Card)',
    },

    // Expired card
    EXPIRED: {
        number: '4000 0000 0000 0069',
        exp_month: 12,
        exp_year: 2025,
        cvc: '123',
        description: 'Visa (Expired)',
    },

    // Processing error
    ERROR: {
        number: '4000 0000 0000 0119',
        exp_month: 12,
        exp_year: 2025,
        cvc: '123',
        description: 'Visa (Processing Error)',
    },
};
