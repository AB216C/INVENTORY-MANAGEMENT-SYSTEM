from marshmallow import Schema, fields, validate


class CustomerSchema(Schema):
    customer_id=fields.UUID(dump_only=True)

    cust_name = fields.String(
        required = True,
        validate=validate.Length(min=1, max=100)
    )

    phone = fields.String(
        required=False,
        validate=validate.Length(max=25)
    )

    email = fields.Email(
        required=True,
        validate=validate.Length(max=250)
    )

    address = fields.String(
        required=True,
        validate=validate.Length(min=1,max=100)
    )

customer_schema = CustomerSchema()
customers_schema = CustomerSchema(many=True)
