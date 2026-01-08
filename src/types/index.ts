export interface Bill {
    id: string;
    month: string;
    phone: string;
    customerName: string;
    customerCode: string;
    kWh: number;
    amount: number;
    dueDates: string;
    rawContent: string;
}

export interface User {
    id: string;
    username: string;
    phone: string;
    token: string;
}
