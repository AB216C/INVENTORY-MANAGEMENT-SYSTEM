# Sale Item Schema: Validates and serializes individual products included
# in a sales transaction, connecting Sale Header records to Product records.

from marshmallow import Schema, fields, validate

class SaleItemSchema(Schema):

    sale_id = fields.UUID(required=True)

    product_id = fields.UUID(required=True)

    quantity_sold = fields.Integer(
        required=True,
        validate=validate.Range(min=1)
    )

    unit_price = fields.Decimal(
        required=True,
        as_string=True,
        validate=validate.Range(min=0)
    )

sale_item_schema = SaleItemSchema()
sale_items_schema= SaleItemSchema(many=True)