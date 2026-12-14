"""
Receiving Item Model:Defines the receiving_item table, which records individual products
included in receivings transactions and connects receiving Header with Product.
"""

from sqlalchemy.dialects.postgresql import UUID
from app.extensions import db

#receiving Item table Definition
class ReceivingItem(db.Model):
    __tablename__ = "receiving_item"

    # Database constraints: Ensuring the purchased quantities are positive 
    # and recorded unit prices are not negative
    __table_args__ = (
        db.CheckConstraint("quantity_received > 0"),
        db.CheckConstraint("unit_cost >= 0"),
    )

    #Composite Primary Key and receiving Header Foreign Key
    #Identifies the receivings tranaction associated with this receiving item
    receiving_id = db.Column(
        "receivingid",
        UUID(as_uuid=True),
        db.ForeignKey("receiving_header.receivingid"),
        primary_key=True,
        nullable=False
    )

    #Composite Primary Key and Product Foreign Key
    #Identifies the product included in receivings transaction.
    product_id = db.Column(
        "productid",
        UUID(as_uuid=True),
        db.ForeignKey("product.productid"),
        primary_key=True,
        nullable=False
    )

    quantity_received = db.Column(
        db.Integer,
        nullable=False
    )

    unit_cost = db.Column(
        db.Numeric(10, 2),
        nullable=False
    )

#receiving Header - receiving Item Relationship:
#Each receivingItem belong to one receivingHeader
receiving_header = db.relationship(
    "ReceivingHeader",
    back_populates="receiving_items"
    )

#Product-receiving Item Relationship
#Each receivingItem references only one product
product = db.relationship(
    "Product",
    back_populates="receiving_items"
)