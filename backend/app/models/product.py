import uuid

from sqlalchemy.dialects.postgresql import UUID
from app.extensions import db

class Product(db.Model):
    __tablename__ = "product"

    __table_args__= (
        db.CheckConstraint("prod_price >=0"),
        db.CheckConstraint("reorder_level>=0"),
    )

    product_id = db.Column(
        "productid",
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4
    )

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

    reorder_level = db.Column(
        "reorder_level",
        db.Integer,
        nullable=False
    )

    # One product can have zero or many SaleItem the Sale_item

sale_items = db.relationship(
    "SaleItem",
    back_populates="product"
)