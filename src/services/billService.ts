import { API_URL } from '../config/env';
import { Bill } from '../types';
import { getAuthToken } from './authService';

export async function fetchBills(phone?: string, month?: string): Promise<Bill[]> {
    const token = getAuthToken();

    if (!token) {
        throw new Error('Not authenticated');
    }

    let url = `${API_URL}/bills`;
    const params = new URLSearchParams();
    if (phone) params.append('phone', phone);
    if (month) params.append('month', month);

    if (params.toString()) {
        url += `?${params.toString()}`;
    }

    const res = await fetch(url, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to fetch bills');
    }

    const data = await res.json();
    return data.bills;
}
