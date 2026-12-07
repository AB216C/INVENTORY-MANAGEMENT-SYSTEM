
/**
 * Sales Type Definitions:
 * Defines the data structures used to represent sales transactions
 * and their associated products throughout the frontend application.
 */

/**
 * Sale Header Interface:
 * Defines the main information associated with a sales transaction.
 */

export interface SaleHeader{
    sale_id:string;
    customer_id:string;
    sold_date:string;
}


/**
 * Sale Item Interface:
 * Defines the individual product details recorded within a sales transaction.
 */

export interface SaleItem{
    sale_id:String;
    product_id:string;
    quantity_sold:number;
    unit_price:string;
}

