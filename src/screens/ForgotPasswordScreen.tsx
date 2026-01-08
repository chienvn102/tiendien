import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { requestOTP, verifyOTP, resetPassword } from '../services/otpService';

type Step = 'phone' | 'otp' | 'newPassword' | 'success';

interface ForgotPasswordScreenProps {
    onBack: () => void;
}

export function ForgotPasswordScreen({ onBack }: ForgotPasswordScreenProps) {
    const [step, setStep] = useState<Step>('phone');
    const [phone, setPhone] = useState('');
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [resetToken, setResetToken] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [resendCountdown, setResendCountdown] = useState(0);

    // Countdown timer for resend button
    useEffect(() => {
        if (resendCountdown > 0) {
            const timer = setTimeout(() => setResendCountdown(resendCountdown - 1), 1000);
            return () => clearTimeout(timer);
        }
    }, [resendCountdown]);

    const handleRequestOTP = async () => {
        if (!phone.trim()) {
            setError('Vui lòng nhập số điện thoại');
            return;
        }
        setLoading(true);
        setError(null);
        try {
            await requestOTP(phone.trim());
            setStep('otp');
            setResendCountdown(120); // 2 minutes
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Có lỗi xảy ra');
        } finally {
            setLoading(false);
        }
    };

    const handleResendOTP = async () => {
        if (resendCountdown > 0) return;
        setLoading(true);
        setError(null);
        try {
            await requestOTP(phone.trim());
            setResendCountdown(120); // 2 minutes
            setOtp('');
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Có lỗi xảy ra');
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOTP = async () => {
        if (otp.length !== 6) {
            setError('Mã OTP phải có 6 số');
            return;
        }
        setLoading(true);
        setError(null);
        try {
            const token = await verifyOTP(phone, otp);
            setResetToken(token);
            setStep('newPassword');
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Mã OTP không đúng');
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async () => {
        if (newPassword.length < 6) {
            setError('Mật khẩu phải có ít nhất 6 ký tự');
            return;
        }
        if (newPassword !== confirmPassword) {
            setError('Mật khẩu xác nhận không khớp');
            return;
        }
        setLoading(true);
        setError(null);
        try {
            await resetPassword(phone, resetToken, newPassword);
            setStep('success');
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Có lỗi xảy ra');
        } finally {
            setLoading(false);
        }
    };

    const formatCountdown = (seconds: number): string => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const renderStep = () => {
        switch (step) {
            case 'phone':
                return (
                    <>
                        <Text style={styles.stepTitle}>Nhập số điện thoại</Text>
                        <Text style={styles.stepDesc}>
                            Chúng tôi sẽ gửi mã OTP đến số điện thoại của bạn
                        </Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Số điện thoại"
                            placeholderTextColor="#999"
                            value={phone}
                            onChangeText={setPhone}
                            keyboardType="phone-pad"
                            editable={!loading}
                        />
                        <TouchableOpacity
                            style={[styles.button, loading && styles.buttonDisabled]}
                            onPress={handleRequestOTP}
                            disabled={loading}>
                            {loading ? (
                                <ActivityIndicator color="#FFF" />
                            ) : (
                                <Text style={styles.buttonText}>Gửi mã OTP</Text>
                            )}
                        </TouchableOpacity>
                    </>
                );

            case 'otp':
                return (
                    <>
                        <Text style={styles.stepTitle}>Nhập mã OTP</Text>
                        <Text style={styles.stepDesc}>
                            Mã OTP 6 số đã được gửi đến {phone}
                        </Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Mã OTP (6 số)"
                            placeholderTextColor="#999"
                            value={otp}
                            onChangeText={setOtp}
                            keyboardType="number-pad"
                            maxLength={6}
                            editable={!loading}
                        />
                        <TouchableOpacity
                            style={[styles.button, loading && styles.buttonDisabled]}
                            onPress={handleVerifyOTP}
                            disabled={loading}>
                            {loading ? (
                                <ActivityIndicator color="#FFF" />
                            ) : (
                                <Text style={styles.buttonText}>Xác nhận</Text>
                            )}
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={handleResendOTP}
                            disabled={resendCountdown > 0 || loading}>
                            <Text style={[
                                styles.linkText,
                                resendCountdown > 0 && styles.linkTextDisabled
                            ]}>
                                {resendCountdown > 0
                                    ? `Gửi lại sau ${formatCountdown(resendCountdown)}`
                                    : 'Gửi lại mã OTP'}
                            </Text>
                        </TouchableOpacity>
                    </>
                );

            case 'newPassword':
                return (
                    <>
                        <Text style={styles.stepTitle}>Đặt mật khẩu mới</Text>
                        <Text style={styles.stepDesc}>
                            Nhập mật khẩu mới cho tài khoản {phone}
                        </Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Mật khẩu mới (ít nhất 6 ký tự)"
                            placeholderTextColor="#999"
                            value={newPassword}
                            onChangeText={setNewPassword}
                            secureTextEntry
                            editable={!loading}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="Xác nhận mật khẩu"
                            placeholderTextColor="#999"
                            value={confirmPassword}
                            onChangeText={setConfirmPassword}
                            secureTextEntry
                            editable={!loading}
                        />
                        <TouchableOpacity
                            style={[styles.button, loading && styles.buttonDisabled]}
                            onPress={handleResetPassword}
                            disabled={loading}>
                            {loading ? (
                                <ActivityIndicator color="#FFF" />
                            ) : (
                                <Text style={styles.buttonText}>Đổi mật khẩu</Text>
                            )}
                        </TouchableOpacity>
                    </>
                );

            case 'success':
                return (
                    <>
                        <Text style={styles.successIcon}>✓</Text>
                        <Text style={styles.stepTitle}>Thành công!</Text>
                        <Text style={styles.stepDesc}>
                            Mật khẩu của bạn đã được đổi. Vui lòng đăng nhập lại.
                        </Text>
                        <TouchableOpacity style={styles.button} onPress={onBack}>
                            <Text style={styles.buttonText}>Đăng nhập</Text>
                        </TouchableOpacity>
                    </>
                );
        }
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <View style={styles.content}>
                <TouchableOpacity style={styles.backButton} onPress={onBack}>
                    <Text style={styles.backText}>← Quay lại</Text>
                </TouchableOpacity>

                <View style={styles.form}>
                    {error && <Text style={styles.error}>{error}</Text>}
                    {renderStep()}
                </View>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#007AFF',
    },
    content: {
        flex: 1,
        padding: 24,
    },
    backButton: {
        marginBottom: 20,
    },
    backText: {
        color: '#FFF',
        fontSize: 16,
    },
    form: {
        backgroundColor: '#FFF',
        borderRadius: 16,
        padding: 24,
    },
    stepTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
        textAlign: 'center',
    },
    stepDesc: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
        marginBottom: 24,
    },
    input: {
        backgroundColor: '#F5F5F5',
        borderRadius: 8,
        padding: 16,
        fontSize: 16,
        marginBottom: 16,
        color: '#333',
    },
    error: {
        color: '#E53935',
        fontSize: 14,
        marginBottom: 16,
        textAlign: 'center',
    },
    button: {
        backgroundColor: '#007AFF',
        borderRadius: 8,
        padding: 16,
        alignItems: 'center',
        marginBottom: 16,
    },
    buttonDisabled: {
        opacity: 0.7,
    },
    buttonText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: '600',
    },
    linkText: {
        color: '#007AFF',
        fontSize: 14,
        textAlign: 'center',
    },
    linkTextDisabled: {
        color: '#999',
    },
    successIcon: {
        fontSize: 64,
        color: '#4CD964',
        textAlign: 'center',
        marginBottom: 16,
    },
});
