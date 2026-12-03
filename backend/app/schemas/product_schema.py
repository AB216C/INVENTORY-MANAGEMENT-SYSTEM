from marshmallow import Schema, fields, validate


class ProductSchema(Schema):
    product_id=fields.UUID(dump_only=True)

    sku = fields.String(
        required=True,
        validate = validate.Length(min=1,max=100)
    )

    prod_name = fields.String(
        required = True,
        validate=validate.Length(min=1, max=100)
    )

    description = fields.String(
        required=True,
        validate=validate.Length(max=250)
    )

    prod_price = fields.Decimal(
        required=True,
        as_string=True,
        validate=validate.Range(min=0)
    )

    reorder_level = fields.Integer(
        required=True,
        validate = validate.Range(min=0)
    )

product_schema = ProductSchema()
products_schema = ProductSchema(many=True)
