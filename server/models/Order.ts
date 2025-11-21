import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    orderItems: [{
        name: { type: String, required: true },
        qty: { type: Number, required: true },
        image: { type: String, required: true },
        price: { type: Number, required: true },
        product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
        size: String,
        color: String
    }],
    shippingAddress: {
        address: { type: String, required: true },
        city: { type: String, required: true },
        postalCode: { type: String, required: true },
        country: { type: String, required: true },
    },
    paymentMethod: { type: String, required: true },
    paymentResult: {
        id: String,
        status: String,
        update_time: String,
        email_address: String,
    },
    itemsPrice: { type: Number, required: true, default: 0.0 },
    taxPrice: { type: Number, required: true, default: 0.0 },
    shippingPrice: { type: Number, required: true, default: 0.0 },
    totalPrice: { type: Number, required: true, default: 0.0 },
    isPaid: { type: Boolean, required: true, default: false },
    paidAt: { type: Date },
    isDelivered: { type: Boolean, required: true, default: false },
    deliveredAt: { type: Date },
    // Stripe payment fields
    stripeSessionId: { type: String, unique: true, sparse: true, index: true },
    stripePaymentIntentId: { type: String, unique: true, sparse: true, index: true },
    stripeCustomerId: { type: String, sparse: true },
    // PCI compliance - only store last 4 digits of card
    cardLast4: String,
    cardBrand: String,
    // Encryption flag
    sensitiveDataEncrypted: { type: Boolean, default: false },
}, { timestamps: true });

// Index for Stripe queries
orderSchema.index({ stripeSessionId: 1 });
orderSchema.index({ stripePaymentIntentId: 1 });
orderSchema.index({ user: 1, createdAt: -1 });
orderSchema.index({ isPaid: 1, createdAt: -1 });

export default mongoose.model('Order', orderSchema);
