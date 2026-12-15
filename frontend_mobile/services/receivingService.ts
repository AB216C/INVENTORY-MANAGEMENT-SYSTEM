/**
 * Receiving Service:
 * Handles communication between the frontend and the backend
 * Receivings API using HTTP requests.
 * Supports retrieving Receivings transactions, retrieving their
 * associated Receiving items, creating Receivings, and adding products to existing Receivings transactions.
 */


import { ReceivingHeader, ReceivingItem } from '../types/receiving';


// Backend Receivings API Configuration
// Define the base URL used for all Receivings-related API requests.
const API_URL = 'http://127.0.0.1:5001/api/receivings/';

// Retrieve all Receivings transactions
export async function getReceivings(): Promise<ReceivingHeader[]> {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error('Unable to retrieve receivings.');
    }

    return await response.json();
}

// Retrieve products associated with a specific Receiving
export async function getReceivingItems(receivingId: string): Promise<ReceivingItem[]> {
        const response = await fetch(`${API_URL}${receivingId}/items`);

        if (!response.ok) {
            throw new Error('Unable to retrieve receiving items.');
        }

        return await response.json();
    }

// Create a new Receivings transaction associated with an existing customer.
export async function createReceiving(
        receiving: Omit<ReceivingHeader, 'receiving_id'>
    ): Promise<ReceivingHeader> {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(receiving)
        });

        if (!response.ok) {
            throw new Error('Unable to create Receivings transaction.');
        }

        return await response.json();
    }

// Add a product to an existing Receivings transaction.
export async function createReceivingItem(
        receivingItem: ReceivingItem
    ): Promise<ReceivingItem> {
        const response = await fetch(
            `${API_URL}${receivingItem.receiving_id}/items`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(receivingItem)
            }
        );

        if (!response.ok) {
            throw new Error('Unable to add product to receivings transaction.');
        }

        return await response.json();
    }