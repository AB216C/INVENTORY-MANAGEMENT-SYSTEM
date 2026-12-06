from flask import Blueprint, request, jsonify
from marshmallow import ValidationError

from app.schemas.customer_schema import (
    customer_schema,
    customers_schema
)

from app.services import customer_service


customer_bp = Blueprint("customers", __name__, url_prefix="/api/customers")


@customer_bp.route("/", methods=["GET"])
def get_customers():
    customers = customer_service.get_all_customers()
    return jsonify(customers_schema.dump(customers)),200

@customer_bp.route("/<uuid:customer_id>", methods=["GET"])
def get_customer(customer_id):
    customer = customer_service.get_customer_by_id(customer_id)

    if customer is None:
        return jsonify({"Error":"customer not found"}),404
    return jsonify(customer_schema.dump(customer)),200

@customer_bp.route("/", methods=["POST"])
def create_customer():
    try:
        data = customer_schema.load(request.get_json())
        customer = customer_service.create_customer(data)

        return jsonify(customer_schema.dump(customer)),201

    except ValidationError as error:
        return jsonify({"Errors": error.messages}),400

@customer_bp.route("/<uuid:customer_id>", methods=["PUT"])
def update_customer(customer_id):
    try:
        data = customer_schema.load(request.get_json(),partial=True)
        customer = customer_service.update_customer(customer_id, data)

        if customer is None:
            return jsonify({"Error": "customer not found"}),404
        else:
            return jsonify(customer_schema.dump(customer)),200

    except ValidationError as error:
        return jsonify({"errors": error.messages}),400

@customer_bp.route("/<uuid:customer_id>", methods = ["DELETE"])
def delete_customer(customer_id):
    deleted = customer_service.delete_customer(customer_id)

    if not deleted:
        return jsonify({"Error": "customer not found"}),404
    else:
        return jsonify({"Message": "customer deleted successfully"}),200
    