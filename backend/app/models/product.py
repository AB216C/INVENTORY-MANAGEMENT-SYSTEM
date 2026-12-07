"""
Product Model: Defines the product table, its attributes, data constraints,
primary key, and relationship with sales transactions.
"""

import uuid

from sqlalchemy.dialects.postgresql import UUID
from app.extensions import db

#Product Table Definition
class Product(db.Model):
    __tablename__ = "product"

    # Database Constraints: Prevent negative product prices and reorder levels
    __table_args__= (
        db.CheckConstraint("prod_price >=0"),
        db.CheckConstraint("reorder_level>=0"),
    )

    # Primary Key: To uniquely ididentify each product using UUID
    product_id = db.Column(
        "productid",
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4
    )
    #Product identification information
    sku = db.Column(
        "sku", db.String(100),
        unique=True,
        nullable=False
    )

    prod_name = db.Column(
        "prod_name",
        db.String(100),
        nullable=False
        )

    #Product Description and pricing
    description = db.Column(
        "description",
        db.String(250),
        nullable=True
    )

    prod_price = db.Column(
        "prod_price",
        db.Numeric(10,2),
        nullable=False
    )
    #Inventory Reordering information
    reorder_level = db.Column(
        "reorder_level",
        db.Integer,
        nullable=False
    )

    #Product-Sales Relationship
    # One product can have zero or many SaleItem records

sale_items = db.relationship(
    "SaleItem",
    back_populates="product"
)