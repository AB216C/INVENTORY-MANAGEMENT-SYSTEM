/**
 * Sale Service:
 * Handles communication between the frontend and the backend
 * Sales API using HTTP requests.
 * Supports retrieving sales transactions, retrieving their
 * associated sale items, creating sales, and adding products to existing sales transactions.
 */


import { SaleHeader, SaleItem } from '../types/sale';


// Backend Sales API Configuration
// Define the base URL used for all sales-related API requests.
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

// Create a new sales transaction associated with an existing customer.
export async function createSale(
        sale: Omit<SaleHeader, 'sale_id'>
    ): Promise<SaleHeader> {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(sale)
        });

        if (!response.ok) {
            throw new Error('Unable to create sales transaction.');
        }

        return await response.json();
    }

// Add a product to an existing sales transaction.
export async function createSaleItem(
        saleItem: SaleItem
    ): Promise<SaleItem> {
        const response = await fetch(
            `${API_URL}${saleItem.sale_id}/items`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(saleItem)
            }
        );

        if (!response.ok) {
            throw new Error('Unable to add product to sales transaction.');
        }

        return await response.json();
    }