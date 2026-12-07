
"""
Customer Model: Defines the customer table, its attributes, primary key,
and relationship with sales transactions.
"""
import uuid

from sqlalchemy.dialects.postgresql import UUID
from app.extensions import db

# Customer Table Definition
class Customer(db.Model):
    __tablename__ = "customer"

    # Primary ke: uniquely identifies each customer using UUID
    customer_id = db.Column(
        "customerid",
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4
    )
    # Customer Personal and Contact Information
    cust_name = db.Column(
        "cust_name",
        db.String(100),
        nullable=False
        )

    phone = db.Column(
        "phone",
        db.String(20),
        nullable=False
    )

    email = db.Column(
        "email", db.String(100),
        unique=True,
        nullable=False
    )

    address = db.Column(
        "address", db.String(100),
        nullable=False
    )

# Customer-Sales Relationship
# One Customer can have zero or many Sales records

sale_header = db.relationship(
    "SaleHeader",
    back_populates="customer"
)