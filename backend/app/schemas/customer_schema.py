"""
Customer Schema: Defines the validation and serialization rules for customer data.
Ensures incoming customer information meets the required data formats
and field constraints before database operations.
"""

from marshmallow import Schema, fields, validate

#Customer Data Schema Definition
class CustomerSchema(Schema):

    #Customer Primary kEY: Created by database but excluded during input validations
    customer_id=fields.UUID(dump_only=True)


    #Customer name Validation
    cust_name = fields.String(
        required = True,
        validate=validate.Length(min=1, max=100)
    )

    phone = fields.String(
        required=False,
        validate=validate.Length(max=25)
    )

    #Customer Email Validation: Ensures a valid email format and maximum length
    email = fields.Email(
        required=True,
        validate=validate.Length(max=250)
    )

    #Customer Address Validation
    address = fields.String(
        required=True,
        validate=validate.Length(min=1,max=100)
    )

#Schema Instances for Invididual and multiple customer records
customer_schema = CustomerSchema()
customers_schema = CustomerSchema(many=True)
