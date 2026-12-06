import {Customer} from '../types/customer';

const API_URL = 'http://127.0.0.1:5001/api/customers/';

export async function getCustomers(): Promise<Customer[]> {
    const response = await fetch(API_URL);
    
    if(!response.ok)
        {
            throw new Error('Failed to Fetch customers');
        }
    else
        return response.json();
}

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


export async function deleteCustomer(customerId: string): Promise<void> {
    const response = await fetch(`${API_URL}${customerId}`, {
        method:'DELETE',
    });

    if (!response.ok){
        throw new Error('Failed to delete customer');
    }
}