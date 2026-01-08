import { useState, useEffect, useCallback } from 'react';
import { Bill } from '../types';
import { fetchBills } from '../services/billService';

interface UseBillsResult {
    bills: Bill[];
    loading: boolean;
    error: string | null;
    refetch: () => void;
}

export function useBills(month?: string): UseBillsResult {
    const [bills, setBills] = useState<Bill[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const loadBills = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await fetchBills(undefined, month);
            setBills(data);
        } catch (e: unknown) {
            const message = e instanceof Error ? e.message : 'Unknown error';
            setError(message);
        } finally {
            setLoading(false);
        }
    }, [month]);

    useEffect(() => {
        loadBills();
    }, [loadBills]);

    return { bills, loading, error, refetch: loadBills };
}
