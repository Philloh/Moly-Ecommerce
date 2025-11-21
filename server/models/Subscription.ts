import mongoose, { Schema, Document } from 'mongoose';

export interface ISubscription extends Document {
    userId: string;
    stripeSubscriptionId: string;
    stripeCustomerId: string;
    plan: 'vip_monthly' | 'vip_annual';
    status: 'active' | 'past_due' | 'unpaid' | 'canceled' | 'trialing';
    currentPeriodStart: Date;
    currentPeriodEnd: Date;
    cancelAt?: Date;
    cancelAtPeriodEnd: boolean;
    canceledAt?: Date;
    endedAt?: Date;
    trialStart?: Date;
    trialEnd?: Date;
    metadata?: Record<string, any>;
    createdAt: Date;
    updatedAt: Date;
}

const SubscriptionSchema = new Schema<ISubscription>({
    userId: {
        type: String,
        required: true,
        index: true,
        unique: true,
    },
    stripeSubscriptionId: {
        type: String,
        required: true,
        unique: true,
        index: true,
    },
    stripeCustomerId: {
        type: String,
        required: true,
        index: true,
    },
    plan: {
        type: String,
        enum: ['vip_monthly', 'vip_annual'],
        required: true,
    },
    status: {
        type: String,
        enum: ['active', 'past_due', 'unpaid', 'canceled', 'trialing'],
        default: 'trialing',
        index: true,
    },
    currentPeriodStart: {
        type: Date,
        required: true,
    },
    currentPeriodEnd: {
        type: Date,
        required: true,
    },
    cancelAt: Date,
    cancelAtPeriodEnd: {
        type: Boolean,
        default: false,
    },
    canceledAt: Date,
    endedAt: Date,
    trialStart: Date,
    trialEnd: Date,
    metadata: {
        type: Schema.Types.Mixed,
        default: {},
    },
    createdAt: {
        type: Date,
        default: Date.now,
        index: true,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    },
});

// Update timestamp on save
SubscriptionSchema.pre('save', function (next) {
    this.updatedAt = new Date();
    next();
});

// Index for active subscriptions
SubscriptionSchema.index({ status: 1, currentPeriodEnd: 1 });
SubscriptionSchema.index({ userId: 1, status: 1 });

export default mongoose.models.Subscription || mongoose.model<ISubscription>('Subscription', SubscriptionSchema);
