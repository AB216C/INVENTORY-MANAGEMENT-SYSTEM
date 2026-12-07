
"""
Product Routes:Defines the REST API endpoints for managing product records.
Supports retrieving, creating, updating, and deleting products.
"""

from flask import Blueprint, request, jsonify
from marshmallow import ValidationError

from app.schemas.product_schema import (
    product_schema,
    products_schema
)

from app.services import product_service

#Porduct API Blueprint Configuration
product_bp = Blueprint("products", __name__, url_prefix="/api/products")

#Retrieve all product records
@product_bp.route("/", methods=["GET"])
def get_products():
    products = product_service.get_all_products()
    return jsonify(products_schema.dump(products)),200

#Retrieve a specific product by id
@product_bp.route("/<uuid:product_id>", methods=["GET"])
def get_product(product_id):
    product = product_service.get_product_by_id(product_id)

    if product is None:
        return jsonify({"Error":"Product not found"}),404
    return jsonify(product_schema.dump(product)),200

#Create a new product
@product_bp.route("/", methods=["POST"])
def create_product():
    try:
        data = product_schema.load(request.get_json())
        product = product_service.create_product(data)

        return jsonify(product_schema.dump(product)),201

    except ValidationError as error:
        return jsonify({"Errors": error.messages}),400

#Udpate an existing product
@product_bp.route("/<uuid:product_id>", methods=["PUT"])
def update_product(product_id):
    try:        #Allow minor updates by validating only the fields suppiied in the request
        data = product_schema.load(request.get_json(),partial=True)
        product = product_service.update_product(product_id, data)

        if product is None:
            return jsonify({"Error": "Product not found"}),404
        else:
            return jsonify(product_schema.dump(product)),200

    except ValidationError as error:
        return jsonify({"errors": error.messages}),400

#Delete an existing product
@product_bp.route("/<uuid:product_id>", methods = ["DELETE"])
def delete_product(product_id):
    deleted = product_service.delete_product(product_id)

    if not deleted:
        return jsonify({"Error": "Product not found"}),404
    else:
        return jsonify({"message": "Product deleted successfully"}),200
    