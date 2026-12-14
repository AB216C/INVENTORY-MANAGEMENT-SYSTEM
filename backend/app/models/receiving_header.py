"""
Receiving Header Model:Defines the receiving_header table, which stores the main information
for each receivings transaction and its relationships with customers
and receiving items.
"""

import uuid

from sqlalchemy.dialects.postgresql import UUID
from app.extensions import db

#receiving Header Table Definition
class ReceivingHeader(db.Model):
    __tablename__ = "receiving_header"
    #Primary key: Identifies each receiving transaction using UUID
    receiving_id = db.Column(
        "receivingid",
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4
    )
    
    #Supplier Foreign Key: Associates each receivings transaction with one Supplier.
    supplier_id = db.Column(
        "supplierid",
        UUID(as_uuid=True),
        db.ForeignKey("supplier.supplierid"),
        nullable=False
    )

    receiving_date = db.Column(
        db.Date,
        nullable=False
    )


#Customer-receivings Relationship
# Each receivingHeader belogns to only one Customer

supplier = db.relationship(
    "Supplier",
    back_populates="receiving_headers"
)

#receiving Header - receiving Item Relationship
#One receivingHeader can have zero or many receivingItem records.

receiving_items = db.relationship(
    "ReceivingItem",
    back_populates="receiving_header"
)