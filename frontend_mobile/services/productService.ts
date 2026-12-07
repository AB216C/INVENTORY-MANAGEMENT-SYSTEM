/**
 * Product Service:
 * Handles communication between the frontend and the backend
 * Product API using HTTP requests.
 */

import {Product} from '../types/product';

// Backend Product API Configuration
// Define the base URL used for all product-related API requests.
const API_URL = 'http://127.0.0.1:5001/api/products/';

// Retrieve All Products
// Send a GET request to retrieve all registered product records.
export async function getProducts(): Promise<Product[]> {
    const response = await fetch(API_URL);
    
    // Check whether the backend successfully processed the request.
    if(!response.ok)
        {
            throw new Error('Failed to Fetch products');
        }
    else
        return response.json();
}

// Create a New Product
// Send a POST request containing the new product information.
export async function createProduct(product: Omit<Product,'product_id'>):Promise<Product>{
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-type': 'application/json',
        },
        body: JSON.stringify(product),
    });


    if(!response.ok){
        throw new Error('Failed to create product')
    }
    else
        return response.json();
}

// Update an Existing Product
// Send a PUT request containing the product ID and updated information.
// Partial updates allow the request to include only the supplied fields.
export async function updateProduct(productId:string,product:Partial<Omit<Product,'product_id'>>):
    Promise<Product>{
    const response = await fetch(`${API_URL}${productId}`,{
        method: 'PUT',
        headers: {
            'Content-type': 'application/json',
        },
        body: JSON.stringify(product),
    });


    if(!response.ok){
        throw new Error('Failed to create product')
    }
    else
        return response.json();
    }

// Delete an Existing Product
// Send a DELETE request using the product's unique ID.
export async function deleteProduct(productId: String): Promise<void> {
    const response = await fetch(`${API_URL}${productId}`, {
        method:'DELETE',
    });

    if (!response.ok){
        throw new Error('Failed to delete product');
    }
}