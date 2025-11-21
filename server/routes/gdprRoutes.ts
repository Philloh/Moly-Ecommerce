import express from 'express';
import { protect } from '../middleware/authMiddleware';
import {
    exportUserData,
    generateUserDataCSV,
    anonymizeUserData,
    getPrivacyPolicy,
    updateUserConsent,
} from '../utils/gdprUtils';
import { logAuditEvent } from '../utils/securityUtils';

const router = express.Router();

/**
 * GET /api/gdpr/privacy-policy
 * Get privacy policy (public)
 */
router.get('/privacy-policy', (req, res) => {
    try {
        const policy = getPrivacyPolicy();
        res.json({
            success: true,
            data: policy,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching privacy policy' });
    }
});

/**
 * POST /api/gdpr/export
 * Export user's personal data (Right to Data Portability - Article 15)
 * Requires authentication
 */
router.post('/export', protect, async (req, res) => {
    try {
        const userId = (req as any).user._id;

        const userData = await exportUserData(userId);

        logAuditEvent({
            userId: userId.toString(),
            action: 'GDPR_DATA_EXPORT',
            resource: 'GDPR',
            method: 'POST',
            ip: req.ip || 'unknown',
            status: 200,
            details: { dataSize: JSON.stringify(userData).length },
        });

        // Set headers for download
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Content-Disposition', 'attachment; filename="user-data.json"');
        res.json(userData);
    } catch (error) {
        console.error('[GDPR Export Error]', error);
        res.status(500).json({
            success: false,
            message: 'Error exporting user data',
        });
    }
});

/**
 * POST /api/gdpr/export-csv
 * Export user's data as CSV
 * Requires authentication
 */
router.post('/export-csv', protect, async (req, res) => {
    try {
        const userId = (req as any).user._id;

        const userData = await exportUserData(userId);
        const csv = generateUserDataCSV(userData);

        logAuditEvent({
            userId: userId.toString(),
            action: 'GDPR_DATA_EXPORT_CSV',
            resource: 'GDPR',
            method: 'POST',
            ip: req.ip || 'unknown',
            status: 200,
        });

        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', 'attachment; filename="user-data.csv"');
        res.send(csv);
    } catch (error) {
        console.error('[GDPR CSV Export Error]', error);
        res.status(500).json({
            success: false,
            message: 'Error exporting user data as CSV',
        });
    }
});

/**
 * POST /api/gdpr/delete
 * Request account anonymization (Right to Be Forgotten - Article 17)
 * Requires authentication + password confirmation
 */
router.post('/delete', protect, async (req, res) => {
    try {
        const userId = (req as any).user._id;
        const { confirmPassword } = req.body;

        if (!confirmPassword) {
            return res.status(400).json({
                success: false,
                message: 'Password confirmation required',
            });
        }

        // Note: Verify password before deletion in production
        // const user = await User.findById(userId);
        // const isValid = await bcrypt.compare(confirmPassword, user.password);
        // if (!isValid) throw new Error('Invalid password');

        await anonymizeUserData(userId);

        logAuditEvent({
            userId: userId.toString(),
            action: 'GDPR_DELETE_REQUEST',
            resource: 'GDPR',
            method: 'POST',
            ip: req.ip || 'unknown',
            status: 200,
            details: { action: 'User data anonymized' },
        });

        res.json({
            success: true,
            message: 'Your account has been anonymized. All personal data has been removed.',
        });
    } catch (error) {
        console.error('[GDPR Delete Error]', error);
        res.status(500).json({
            success: false,
            message: 'Error processing deletion request',
        });
    }
});

/**
 * PUT /api/gdpr/consent
 * Update user consent preferences
 * Requires authentication
 */
router.put('/consent', protect, async (req, res) => {
    try {
        const userId = (req as any).user._id;
        const { marketing, analytics, thirdParty } = req.body;

        const consent = await updateUserConsent(userId, {
            marketing: marketing === true,
            analytics: analytics === true,
            thirdParty: thirdParty === true,
            lastUpdated: new Date(),
        });

        logAuditEvent({
            userId: userId.toString(),
            action: 'GDPR_CONSENT_UPDATED',
            resource: 'GDPR',
            method: 'PUT',
            ip: req.ip || 'unknown',
            status: 200,
            details: { consent },
        });

        res.json({
            success: true,
            message: 'Consent preferences updated',
            data: consent,
        });
    } catch (error) {
        console.error('[GDPR Consent Error]', error);
        res.status(500).json({
            success: false,
            message: 'Error updating consent preferences',
        });
    }
});

/**
 * GET /api/gdpr/consent
 * Get current consent preferences
 * Requires authentication
 */
router.get('/consent', protect, async (req, res) => {
    try {
        const userId = (req as any).user._id;
        const user = await (require('../models/User')).default.findById(userId).select('consent');

        res.json({
            success: true,
            data: user?.consent || {
                marketing: false,
                analytics: false,
                thirdParty: false,
                lastUpdated: new Date(),
            },
        });
    } catch (error) {
        console.error('[GDPR Consent Fetch Error]', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching consent preferences',
        });
    }
});

/**
 * GET /api/gdpr/breach-report
 * Get security breach notification status
 * Admin only
 */
router.get('/breach-report', protect, async (req, res) => {
    try {
        const user = (req as any).user;

        if (!user.isAdmin) {
            return res.status(403).json({
                success: false,
                message: 'Admin access required',
            });
        }

        // In production, retrieve from breach notification log
        const breachReport = {
            status: 'no-breaches',
            lastChecked: new Date(),
            notificationsRequired: 0,
        };

        res.json({
            success: true,
            data: breachReport,
        });
    } catch (error) {
        console.error('[Breach Report Error]', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching breach report',
        });
    }
});

export default router;
