
"""
Sale Service:Handles database operations for sales transactions and their
associated sale items using SQLAlchemy ORM.
"""

from app.extensions import db
from app.models.sale_header import SaleHeader
from app.models.sale_item import SaleItem


# Retrieve all sales transactions
def get_all_sales():
    return SaleHeader.query.all()


# Retrieve one sales transaction by ID
def get_sale_by_id(sale_id):
    return db.session.get(SaleHeader, sale_id)


# Create a new sales transaction
def create_sale(data):
    #Create a SaleHeader instance using the validated transaction data
    sale = SaleHeader(**data)

    db.session.add(sale)
    db.session.commit()

    return sale


# Retrieve all items belonging to a sales transaction
def get_sale_items(sale_id):
    return SaleItem.query.filter_by(sale_id=sale_id).all()


# Add a product to an existing sales transaction
def create_sale_item(data):
    #Create the SaleItem instance linking a product to its sales transaction
    sale_item = SaleItem(**data)

    db.session.add(sale_item)
    db.session.commit()

    return sale_item