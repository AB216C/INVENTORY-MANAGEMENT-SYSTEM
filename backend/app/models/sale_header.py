"""
Sale Header Model:Defines the sale_header table, which stores the main information
for each sales transaction and its relationships with customers
and sale items.
"""

import uuid

from sqlalchemy.dialects.postgresql import UUID
from app.extensions import db

#Sale Header Table Definition
class SaleHeader(db.Model):
    __tablename__ = "sale_header"
    #Primary key: Identifies each sale transaction using UUID
    sale_id = db.Column(
        "saleid",
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4
    )
    
    #Customer Foreign Key: Associates each sales transaction with one customer.
    customer_id = db.Column(
        "customerid",
        UUID(as_uuid=True),
        db.ForeignKey("customer.customerid"),
        nullable=False
    )

    sold_date = db.Column(
        db.Date,
        nullable=False
    )


#Customer-Sales Relationship
# Each SaleHeader belogns to only one Customer

customer = db.relationship(
    "Customer",
    back_populates="sale_headers"
)

#Sale Header - Sale Item Relationship
#One SaleHeader can have zero or many SaleItem records.

sale_items = db.relationship(
    "SaleItem",
    back_populates="sale_header"
)