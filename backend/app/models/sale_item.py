"""
Sale Item Model:Defines the sale_item table, which records individual products
included in sales transactions and connects Sale Header with Product.
"""

from sqlalchemy.dialects.postgresql import UUID
from app.extensions import db

#Sale Item table Definition
class SaleItem(db.Model):
    __tablename__ = "sale_item"

    # Database constraints: Ensuring the purchased quantities are positive 
    # and recorded unit prices are not negative
    __table_args__ = (
        db.CheckConstraint("quantity_sold > 0"),
        db.CheckConstraint("unit_price >= 0"),
    )

    #Composite Primary Key and Sale Header Foreign Key
    #Identifies the sales tranaction associated with this sale item
    sale_id = db.Column(
        "saleid",
        UUID(as_uuid=True),
        db.ForeignKey("sale_header.saleid"),
        primary_key=True,
        nullable=False
    )

    #Composite Primary Key and Product Foreign Key
    #Identifies the product included in sales transaction.
    product_id = db.Column(
        "productid",
        UUID(as_uuid=True),
        db.ForeignKey("product.productid"),
        primary_key=True,
        nullable=False
    )

    quantity_sold = db.Column(
        db.Integer,
        nullable=False
    )

    unit_price = db.Column(
        db.Numeric(10, 2),
        nullable=False
    )

#Sale Header - Sale Item Relationship:
#Each SaleItem belong to one saleHeader
sale_header = db.relationship(
    "SaleHeader",
    back_populates="sale_items"
    )

#Product-Sale Item Relationship
#Each SaleItem references only one product
product = db.relationship(
    "Product",
    back_populates="sale_items"
)