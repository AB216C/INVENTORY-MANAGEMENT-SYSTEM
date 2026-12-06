import uuid

from sqlalchemy.dialects.postgresql import UUID
from app.extensions import db

class SaleHeader(db.Model):
    __tablename__ = "sale_header"

    sale_id = db.Column(
        "saleid",
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4
    )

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

# One SaleHeader belogns to only one Customer

customer = db.relationship(
    "Customer",
    back_populates="sale_headers"
)

#One SaleHeader can have zero or many SaleItem records

sale_items = db.relationship(
    "SaleItem",
    back_populates="sale_header"
)