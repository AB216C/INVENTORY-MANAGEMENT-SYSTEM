select * from Customer;
select * from Supplier;
select * from Sale_Header;
select * from Receiving_Header;
select * from Receiving_Item;
select * from sale_item;
select * from Receiving_item;
select * from Inventory;


SELECT
    c.customerid,
    c.cust_name,
    COUNT(s.saleid) AS sales_count
FROM customer c
LEFT JOIN sale_header s
    ON c.customerid = s.customerid
GROUP BY c.customerid, c.cust_name
ORDER BY c.cust_name;
