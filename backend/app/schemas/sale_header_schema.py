
# Sale Header Schema: Validates and serializes sales transaction header data,
# connecting each sales transaction to its associated customer.

from marshmallow import Schema, fields

class SaleHeaderSchema(Schema):

    sale_id = fields.UUID(dump_only=True)

    customer_id = fields.UUID(required=True)

    sold_date = fields.Date(required=True)


sale_header_schema = SaleHeaderSchema()

sale_headers_schema = SaleHeaderSchema(many=True)