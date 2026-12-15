
/**
 * Receiving Type Definitions:
 * Defines the data structures used to represent Receiving transactions
 * and their associated products throughout the frontend application.
 */

/**
 * Receiving Header Interface:
 * Defines the main information associated with a Receiving transaction.
 */

export interface ReceivingHeader{
    receiving_id:string;
    supplier_id:string;
    receiving_date:string;
}


/**
 * Receiving Item Interface:
 * Defines the individual product details recorded within a Receiving transaction.
 */

export interface ReceivingItem{
    receiving_id:String;
    product_id:string;
    quantity_received:number;
    unit_cost:string;
}

