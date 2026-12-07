/**
 * Product Type Definition:
 * Defines the structure of a product record used throughout
 * the frontend application.
 */

export interface Product{
    product_id:string;
    sku:string;
    prod_name:string;
    description:string | null;
    prod_price:string;
    reorder_level:number;
}