
import { SaleHeader, SaleItem } from '../types/sale';

const API_URL = 'http://127.0.0.1:5001/api/sales/';

// Retrieve all sales transactions
export async function getSales(): Promise<SaleHeader[]> {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error('Unable to retrieve sales.');
    }

    return await response.json();
}

// Retrieve products associated with a specific sale
export async function getSaleItems(saleId: string): Promise<SaleItem[]> {
    const response = await fetch(`${API_URL}${saleId}/items`);

    if (!response.ok) {
        throw new Error('Unable to retrieve sale items.');
    }

    return await response.json();
}