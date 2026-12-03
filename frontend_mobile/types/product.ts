export interface Product{
    product_id:string;
    sku:string;
    prod_name:string;
    description:string | null;
    prod_price:string;
    reorder_level:number;
}