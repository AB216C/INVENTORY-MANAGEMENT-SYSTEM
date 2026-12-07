"""
Sale Item Schema: Defines the validation and serialization rules for individual products
included in sales transactions, connecting Sale Header records to Product records.
"""

from marshmallow import Schema, fields, validate

#Sale Item Data Schema Definition
class SaleItemSchema(Schema):

    #Sale Header Foreign Key: Identifies the sales transaction associated with the individual sale item
    sale_id = fields.UUID(required=True)

    #Product Foreign Key: Identifies product included in the sale
    product_id = fields.UUID(required=True)


    #Purchase quantity validation: Requires at least one unit per sale item
    quantity_sold = fields.Integer(
        required=True,
        validate=validate.Range(min=1)
    )

    #Purchase quantity validation: Requires at least one unit per sale item
    unit_price = fields.Decimal(
        required=True,
        as_string=True,
        validate=validate.Range(min=0)
    )

#Schema instances for individual and multiple sale item records
sale_item_schema = SaleItemSchema()
sale_items_schema= SaleItemSchema(many=True)