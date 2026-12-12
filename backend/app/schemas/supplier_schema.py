"""
Supplier Schema: Defines the validation and serialization rules for Supplier data.
Ensures incoming Supplier information meets the required data formats
and field constraints before database operations.
"""

from marshmallow import Schema, fields, validate

#Supplier Data Schema Definition
class SupplierSchema(Schema):

    #Supplier Primary kEY: Created by database but excluded during input validations
    supplier_id=fields.UUID(dump_only=True)

    #Supplier name Validation
    supp_name = fields.String(
        required = True,
        validate=validate.Length(min=1, max=100)
    )

    phone = fields.String(
        required=False,
        validate=validate.Length(max=25)
    )

    #Supplier Email Validation: Ensures a valid email format and maximum length
    email = fields.Email(
        required=True,
        validate=validate.Length(max=250)
    )

    #Supplier Address Validation
    address = fields.String(
        required=True,
        validate=validate.Length(min=1,max=100)
    )

#Schema Instances for Invididual and multiple Supplier records
supplier_schema = SupplierSchema()
suppliers_schema = SupplierSchema(many=True)
