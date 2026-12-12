
"""
Supplier Model: Defines the supplier table, its attributes, primary key,
and relationship with sales transactions.
"""
import uuid

from sqlalchemy.dialects.postgresql import UUID
from app.extensions import db

# supplier Table Definition
class Supplier(db.Model):
    __tablename__ = "supplier"

    # Primary ke: uniquely identifies each supplier using UUID
    supplier_id = db.Column(
        "supplierid",
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4
    )
    # Supplier Personal and Contact Information
    supp_name = db.Column(
        "supp_name",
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

# supplier-Sales Relationship
# One supplier can have zero or many Sales records

sale_header = db.relationship(
    "ReceivingHeader",
    back_populates="supplier"
)