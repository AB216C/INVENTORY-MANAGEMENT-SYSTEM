/**
 * supplier Service:
 * Handles communication between the frontend and the backend
 * supplier API using HTTP requests.
 */

import {Supplier} from '../types/supplier';

// Backend supplier API Configuration
// Define the base URL used for all supplier-related API requests.
const API_URL = 'http://127.0.0.1:5001/api/suppliers/';

// Retrieve All suppliers
// Send a GET request to retrieve all registered supplier records.
export async function getSuppliers(): Promise<Supplier[]> {
    const response = await fetch(API_URL);

     // Check whether the backend successfully processed the request.
    if(!response.ok)
        {
            throw new Error('Failed to Fetch suppliers');
        }
    else
        return response.json();
}

// Create a New supplier
// Send a POST request containing the new supplier's information.
export async function createSupplier(supplier: Omit<Supplier,'supplier_id'>):Promise<Supplier>{
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-type': 'application/json',
        },
        body: JSON.stringify(supplier),
    });


    if(!response.ok){
        throw new Error('Failed to create supplier')
    }
    else
        return response.json();
}

// Update an Existing supplier
// Send a PUT request containing the supplier ID and updated information.
// Partial updates allow the request to include only the supplied fields.
export async function updateSupplier(supplierId:string,supplier:Partial<Omit<Supplier,'supplier_id'>>):
    Promise<Supplier>{
    const response = await fetch(`${API_URL}${supplierId}`,{
        method: 'PUT',
        headers: {
            'Content-type': 'application/json',
        },
        body: JSON.stringify(supplier),
    });


    if(!response.ok){
        throw new Error('Failed to update supplier')
    }
    else
        return response.json();
    }

// Delete an Existing supplier
// Send a DELETE request using the supplier's unique ID.
export async function deleteSupplier(supplierId: string): Promise<void> {
    const response = await fetch(`${API_URL}${supplierId}`, {
        method:'DELETE',
    });

    if (!response.ok){
        throw new Error('Failed to delete supplier');
    }
}