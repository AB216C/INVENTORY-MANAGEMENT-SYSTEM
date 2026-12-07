"""
Product Service: Handles database operations for product records.
Provides functions for retrieving, creating, updating,
and deleting products using SQLAlchemy.
"""

from app.extensions import db
from app.models.product import Product

#Retrieving all product records
def get_all_products():
    return Product.query.order_by(Product.prod_name).all()


#Retrieve a specific product by ID
def get_product_by_id(product_id):
    return db.session.get(Product,product_id)

#Create a new product record
def create_product(data):
    product = Product(**data)

    db.session.add(product)
    db.session.commit()

    return product
#Update an existing Product record
def update_product(product_id, data):
    product = get_product_by_id(product_id)

    if product is None:
        return None

    #Update only the product attributes or changes supplied in the request
    for key, value in data.items():
        setattr(product, key , value)

    db.session.commit()

    return product

#Delete a specific Product record
def delete_product(product_id):
    product = get_product_by_id(product_id)

    if product is None:
        return False

    db.session.delete(product)
    db.session.commit()


    return True



