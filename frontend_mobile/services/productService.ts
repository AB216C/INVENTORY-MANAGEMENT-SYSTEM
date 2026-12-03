import {Product} from '../types/product';

const API_URL = 'http://127.0.0.1:5001/api/products/';

export async function getProducts(): Promise<Product[]> {
    const response = await fetch(API_URL);
    
    if(!response.ok)
        {
            throw new Error('Failed to Fetch products');
        }
    else
        return response.json();
}