import { API_URL } from '../config/env';
import { User } from '../types';

let authToken: string | null = null;
let currentUser: User | null = null;

export function getAuthToken(): string | null {
    return authToken;
}

export function getCurrentUser(): User | null {
    return currentUser;
}

export function setAuth(token: string, user: User) {
    authToken = token;
    currentUser = user;
}

export function clearAuth() {
    authToken = null;
    currentUser = null;
}

export async function login(phone: string, password: string): Promise<User> {
    const res = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phone, password }),
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.error || 'Login failed');
    }

    const user: User = {
        id: data.user.id.toString(),
        username: data.user.name,
        phone: data.user.phone,
        token: data.token,
    };

    setAuth(data.token, user);
    return user;
}

export async function register(
    phone: string,
    password: string,
    name: string,
): Promise<void> {
    const res = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phone, password, name }),
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.error || 'Registration failed');
    }
}
