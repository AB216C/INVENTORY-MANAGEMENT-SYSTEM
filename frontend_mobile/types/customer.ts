/**
 * Customer Type Definition:
 * Defines the structure of a customer record used throughout
 * the frontend application.
 */

export interface Customer{
    customer_id:string;
    cust_name:string;
    phone:string | null;
    email:string;
    address:string
}

