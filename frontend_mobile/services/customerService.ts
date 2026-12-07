/**
 * Customer Service:
 * Handles communication between the frontend and the backend
 * Customer API using HTTP requests.
 */

import {Customer} from '../types/customer';

// Backend Customer API Configuration
// Define the base URL used for all customer-related API requests.
const API_URL = 'http://127.0.0.1:5001/api/customers/';

// Retrieve All Customers
// Send a GET request to retrieve all registered customer records.
export async function getCustomers(): Promise<Customer[]> {
    const response = await fetch(API_URL);

     // Check whether the backend successfully processed the request.
    if(!response.ok)
        {
            throw new Error('Failed to Fetch customers');
        }
    else
        return response.json();
}

// Create a New Customer
// Send a POST request containing the new customer's information.
export async function createCustomer(customer: Omit<Customer,'customer_id'>):Promise<Customer>{
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-type': 'application/json',
        },
        body: JSON.stringify(customer),
    });


    if(!response.ok){
        throw new Error('Failed to create customer')
    }
    else
        return response.json();
}

// Update an Existing Customer
// Send a PUT request containing the customer ID and updated information.
// Partial updates allow the request to include only the supplied fields.
export async function updateCustomer(customerId:string,customer:Partial<Omit<Customer,'customer_id'>>):
    Promise<Customer>{
    const response = await fetch(`${API_URL}${customerId}`,{
        method: 'PUT',
        headers: {
            'Content-type': 'application/json',
        },
        body: JSON.stringify(customer),
    });


    if(!response.ok){
        throw new Error('Failed to update customer')
    }
    else
        return response.json();
    }

// Delete an Existing Customer
// Send a DELETE request using the customer's unique ID.
export async function deleteCustomer(customerId: string): Promise<void> {
    const response = await fetch(`${API_URL}${customerId}`, {
        method:'DELETE',
    });

    if (!response.ok){
        throw new Error('Failed to delete customer');
    }
}