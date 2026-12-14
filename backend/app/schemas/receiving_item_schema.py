"""
Receiving Item Schema: Defines the validation and serialization rules for individual products
included in Receivings transactions, connecting Receiving Header records to Product records.
"""

from marshmallow import Schema, fields, validate

#Receiving Item Data Schema Definition
class ReceivingItemSchema(Schema):

    #Receiving Header Foreign Key: Identifies the Receivings transaction associated with the individual Receiving item
    receiving_id = fields.UUID(required=True)

    #Product Foreign Key: Identifies product included in the Receiving
    product_id = fields.UUID(required=True)


    #Purchase quantity validation: Requires at least one unit per Receiving item
    quantity_received = fields.Integer(
        required=True,
        validate=validate.Range(min=1)
    )

    #Receipt quantity validation: Requires at least one unit per Receiving item
    unit_cost = fields.Decimal(
        required=True,
        as_string=True,
        validate=validate.Range(min=0)
    )

#Schema instances for individual and multiple Receiving item records
receiving_item_schema = ReceivingItemSchema()
receiving_items_schema= ReceivingItemSchema(many=True)