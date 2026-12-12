"""
Supplier Routes: Defines the REST API endpoints for managing supplier records.
Supports retrieving, registering, updating, and deleting suppliers.
"""

from flask import Blueprint, request, jsonify
from marshmallow import ValidationError

from app.schemas.supplier_schema import (
    supplier_schema,
    suppliers_schema
)

from app.services import supplier_service

#supplier API Blueprint Configuration
supplier_bp = Blueprint("suppliers", __name__, url_prefix="/api/suppliers")

#Retrieve all supplier records
@supplier_bp.route("/", methods=["GET"])
def get_suppliers():
    suppliers = supplier_service.get_all_suppliers()
    return jsonify(suppliers_schema.dump(suppliers)),200

#Retrieve a specific supplier by id
@supplier_bp.route("/<uuid:supplier_id>", methods=["GET"])
def get_supplier(supplier_id):
    supplier = supplier_service.get_supplier_by_id(supplier_id)

    if supplier is None:
        return jsonify({"Error":"supplier not found"}),404
    return jsonify(supplier_schema.dump(supplier)),200

#Register a new supplier
@supplier_bp.route("/", methods=["POST"])
def create_supplier():
    try:            #Data validation before creating a record
        data = supplier_schema.load(request.get_json())
        supplier = supplier_service.create_supplier(data)

        return jsonify(supplier_schema.dump(supplier)),201

    except ValidationError as error:
        return jsonify({"Errors": error.messages}),400
    
#Update an existing supplier
@supplier_bp.route("/<uuid:supplier_id>", methods=["PUT"])
def update_supplier(supplier_id):
    try:        #Allow minor updates by Validating only the supplied fields in the request
        data = supplier_schema.load(request.get_json(),partial=True)
        supplier = supplier_service.update_supplier(supplier_id, data)

        if supplier is None:
            return jsonify({"Error": "supplier not found"}),404
        else:
            return jsonify(supplier_schema.dump(supplier)),200

    except ValidationError as error:
        return jsonify({"errors": error.messages}),400

#Delete an existing supplier
@supplier_bp.route("/<uuid:supplier_id>", methods = ["DELETE"])
def delete_supplier(supplier_id):
    deleted = supplier_service.delete_supplier(supplier_id)

    if not deleted:
        return jsonify({"Error": "supplier not found"}),404
    else:
        return jsonify({"Message": "Supplier deleted successfully"}),200
    