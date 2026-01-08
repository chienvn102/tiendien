/**
 * Parse nội dung SMS thành data có cấu trúc
 * Input: "HTX Dong Tien thong bao: so dien tieu thu ma khach hang T1.002 Thang 7 la 98 kWh va so Tien tam tinh la 213.408 dong. Ngay nop 25,26,27/7"
 * Output: { customerCode, month, kWh, amount, dueDates }
 */
export interface ParsedBill {
    customerCode: string;
    month: number;
    kWh: number;
    amount: number;
    dueDates: string;
}

export function parseBillContent(content: string): ParsedBill {
    const result: ParsedBill = {
        customerCode: '',
        month: 0,
        kWh: 0,
        amount: 0,
        dueDates: '',
    };

    // Extract customer code: "ma khach hang T1.002"
    const codeMatch = content.match(/ma khach hang\s+([A-Z0-9.]+)/i);
    if (codeMatch) {
        result.customerCode = codeMatch[1];
    }

    // Extract month: "Thang 7"
    const monthMatch = content.match(/Thang\s+(\d+)/i);
    if (monthMatch) {
        result.month = parseInt(monthMatch[1], 10);
    }

    // Extract kWh: "la 98 kWh"
    const kwhMatch = content.match(/la\s+([\d,.]+)\s*kWh/i);
    if (kwhMatch) {
        result.kWh = parseInt(kwhMatch[1].replace(/[,.]/g, ''), 10);
    }

    // Extract amount: "la 213.408 dong"
    const amountMatch = content.match(/Tien tam tinh la\s+([\d,.]+)\s*dong/i);
    if (amountMatch) {
        result.amount = parseInt(amountMatch[1].replace(/[,.]/g, ''), 10);
    }

    // Extract due dates: "Ngay nop 25,26,27/7"
    const dueMatch = content.match(/Ngay nop\s+([\d,/]+)/i);
    if (dueMatch) {
        result.dueDates = dueMatch[1];
    }

    return result;
}
