import { useState, useCallback } from 'react';
import { User } from '../types';
import {
    login as loginService,
    getCurrentUser,
    clearAuth,
} from '../services/authService';

interface UseAuthResult {
    user: User | null;
    loading: boolean;
    error: string | null;
    login: (phone: string, password: string) => Promise<boolean>;
    logout: () => void;
}

export function useAuth(): UseAuthResult {
    const [user, setUser] = useState<User | null>(getCurrentUser());
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const login = useCallback(async (phone: string, password: string): Promise<boolean> => {
        setLoading(true);
        setError(null);
        try {
            const loggedInUser = await loginService(phone, password);
            setUser(loggedInUser);
            return true;
        } catch (e: unknown) {
            const message = e instanceof Error ? e.message : 'Login failed';
            setError(message);
            return false;
        } finally {
            setLoading(false);
        }
    }, []);

    const logout = useCallback(() => {
        clearAuth();
        setUser(null);
    }, []);

    return { user, loading, error, login, logout };
}
