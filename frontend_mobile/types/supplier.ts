/**
 * Supplier Type Definition:
 * Defines the structure of a supplier record used throughout
 * the frontend application.
 */

export interface Supplier{
    supplier_id:string;
    supp_name:string;
    phone:string | null;
    email:string;
    address:string
}

