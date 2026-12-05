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


export async function deleteProduct(productId: String): Promise<void> {
    const response = await fetch(`${API_URL}${productId}`, {
        method:'DELETE',
    });

    if (!response.ok){
        throw new Error('Failed to delete product');
    }
}