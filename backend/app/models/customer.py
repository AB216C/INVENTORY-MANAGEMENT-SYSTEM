import uuid

from sqlalchemy.dialects.postgresql import UUID
from app.extensions import db

class Customer(db.Model):
    __tablename__ = "customer"

    customer_id = db.Column(
        "customerid",
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4
    )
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

# One Customer canhave zero or many SaleHeader records

sale_header = db.relationship(
    "SaleHeader",
    back_populates="customer"
)