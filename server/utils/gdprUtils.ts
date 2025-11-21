import User from '../models/User';
import { Request, Response } from 'express';
import { generateSecureToken, logAuditEvent } from './securityUtils';

/**
 * GDPR Compliance Utilities
 * Handles user data rights and privacy requirements
 */

// ===== DATA EXPORT (Right to Data Portability) =====
/**
 * Exports all user data in a portable format
 */
export const exportUserData = async (userId: string): Promise<any> => {
    try {
        const user = await User.findById(userId).select('-password');
        
        if (!user) {
            throw new Error('User not found');
        }

        const exportData = {
            exportDate: new Date(),
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                createdAt: user.createdAt,
                updatedAt: user.updatedAt,
                addresses: user.addresses,
                // Add other fields as needed
            },
            // Add related data (orders, reviews, etc.) as needed
        };

        return exportData;
    } catch (error) {
        throw error;
    }
};

/**
 * Generates CSV export of user data
 */
export const generateUserDataCSV = (userData: any): string => {
    const headers = Object.keys(userData.user).join(',');
    const values = Object.values(userData.user)
        .map(v => `"${String(v).replace(/"/g, '""')}"`)
        .join(',');
    
    return `${headers}\n${values}`;
};

// ===== DATA DELETION (Right to Be Forgotten) =====
/**
 * Anonymizes user data instead of hard delete (safer approach)
 */
export const anonymizeUserData = async (userId: string): Promise<void> => {
    try {
        const anonymousId = generateSecureToken(8);
        
        await User.findByIdAndUpdate(userId, {
            name: `Anonymous_${anonymousId}`,
            email: `deleted_${anonymousId}@deleted.local`,
            password: generateSecureToken(32),
            isAdmin: false,
            wishlist: [],
            addresses: [],
        });

        logAuditEvent({
            userId: userId,
            action: 'USER_ANONYMIZED',
            resource: 'User',
            method: 'DELETE',
            ip: '0.0.0.0', // Internal operation
            status: 200,
            details: { message: 'User data anonymized per GDPR request' },
        });
    } catch (error) {
        throw error;
    }
};

/**
 * Hard deletes user account (use with caution)
 */
export const hardDeleteUser = async (userId: string): Promise<void> => {
    try {
        const user = await User.findByIdAndDelete(userId);
        
        if (!user) {
            throw new Error('User not found');
        }

        logAuditEvent({
            userId: userId,
            action: 'USER_HARD_DELETED',
            resource: 'User',
            method: 'DELETE',
            ip: '0.0.0.0',
            status: 200,
            details: { message: 'User account permanently deleted' },
        });
    } catch (error) {
        throw error;
    }
};

// ===== CONSENT MANAGEMENT =====
export interface UserConsent {
    marketing: boolean;
    analytics: boolean;
    thirdParty: boolean;
    lastUpdated: Date;
}

/**
 * Updates user consent preferences
 */
export const updateUserConsent = async (
    userId: string,
    consent: Partial<UserConsent>
): Promise<UserConsent> => {
    try {
        const user = await User.findByIdAndUpdate(
            userId,
            {
                $set: {
                    consent: {
                        ...consent,
                        lastUpdated: new Date(),
                    },
                },
            },
            { new: true }
        );

        logAuditEvent({
            userId: userId,
            action: 'CONSENT_UPDATED',
            resource: 'User',
            method: 'PUT',
            ip: '0.0.0.0',
            status: 200,
            details: { consent },
        });

        return consent as UserConsent;
    } catch (error) {
        throw error;
    }
};

// ===== PRIVACY POLICY & TERMS =====
/**
 * Gets privacy policy version
 */
export const getPrivacyPolicy = (): string => {
    return `
    Privacy Policy
    Last Updated: ${new Date().toISOString()}
    
    1. DATA COLLECTION
    We collect personal data including name, email, and address information.
    
    2. DATA USAGE
    Your data is used to process orders and improve our services.
    
    3. DATA PROTECTION
    All data is encrypted and stored securely on our servers.
    
    4. YOUR RIGHTS
    Under GDPR, you have the right to:
    - Access your data
    - Correct your data
    - Request deletion (right to be forgotten)
    - Receive a copy of your data (data portability)
    - Withdraw consent at any time
    
    5. THIRD PARTIES
    We do not sell or share your data with third parties without consent.
    
    6. CONTACT
    For privacy concerns, contact: privacy@moly.com
    `;
};

// ===== BREACH NOTIFICATION =====
/**
 * Logs security breach for notification
 */
export const logSecurityBreach = (details: {
    type: string;
    severity: 'low' | 'medium' | 'high' | 'critical';
    affectedUsers: number;
    description: string;
}): void => {
    const breach = {
        timestamp: new Date(),
        ...details,
    };

    console.error('[SECURITY BREACH]', JSON.stringify(breach));
    // In production: send alert to security team, notify authorities if required
};

// ===== DATA RETENTION POLICY =====
/**
 * Archives old user data (configurable retention period)
 */
export const archiveOldUserData = async (
    retentionDays: number = 365
): Promise<number> => {
    const archiveDate = new Date();
    archiveDate.setDate(archiveDate.getDate() - retentionDays);

    try {
        const result = await User.updateMany(
            {
                createdAt: { $lt: archiveDate },
                archived: { $ne: true },
            },
            {
                $set: { archived: true },
            }
        );

        logAuditEvent({
            action: 'DATA_ARCHIVED',
            resource: 'User',
            method: 'PUT',
            ip: '0.0.0.0',
            status: 200,
            details: {
                archivedCount: result.modifiedCount,
                retentionDays,
            },
        });

        return result.modifiedCount;
    } catch (error) {
        throw error;
    }
};
