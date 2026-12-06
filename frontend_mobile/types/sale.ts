export interface SaleHeader{
    sale_id:string;
    customer_id:string;
    sold_date:string;
}

export interface SaleItem{
    sale_id:String;
    product_id:string;
    quantity_sold:number;
    unit_price:string;
}

