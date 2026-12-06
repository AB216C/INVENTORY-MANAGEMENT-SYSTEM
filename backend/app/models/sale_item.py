from sqlalchemy.dialects.postgresql import UUID
from app.extensions import db

class SaleItem(db.Model):
    __tablename__ = "sale_item"

    __table_args__ = (
        db.CheckConstraint("quantity_sold > 0"),
        db.CheckConstraint("unit_price >= 0"),
    )

    sale_id = db.Column(
        "saleid",
        UUID(as_uuid=True),
        db.ForeignKey("sale_header.saleid"),
        primary_key=True,
        nullable=False
    )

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

#Add one to many relationship between saleHeader and sale items
sale_header = db.relationship(
    "SaleHeader",
    back_populates="sale_items"
    )

#Add one to zero or many relationship product to sale_items
product = db.relationship(
    "Product",
    back_populates="sale_items"
)