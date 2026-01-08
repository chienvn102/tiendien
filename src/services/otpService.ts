import { API_URL } from '../config/env';

/**
 * Request OTP for password reset
 */
export async function requestOTP(phone: string): Promise<void> {
    const res = await fetch(`${API_URL}/otp/request`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phone }),
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.error || 'Failed to send OTP');
    }
}

/**
 * Verify OTP and get reset token
 */
export async function verifyOTP(
    phone: string,
    code: string,
): Promise<string> {
    const res = await fetch(`${API_URL}/otp/verify`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phone, code }),
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.error || 'Invalid OTP');
    }

    return data.resetToken;
}

/**
 * Reset password with token
 */
export async function resetPassword(
    phone: string,
    resetToken: string,
    newPassword: string,
): Promise<void> {
    const res = await fetch(`${API_URL}/otp/reset-password`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phone, resetToken, newPassword }),
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.error || 'Failed to reset password');
    }
}
