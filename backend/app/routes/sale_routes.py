"""
Sale Routes:Defines the REST API endpoints for creating and retrieving
sales transactions and their associated sale items.
"""

from flask import Blueprint, request, jsonify
from marshmallow import ValidationError

from app.schemas.sale_header_schema import (
    sale_header_schema,
    sale_headers_schema
)

from app.schemas.sale_item_schema import (
    sale_item_schema,
    sale_items_schema
)

from app.services import sale_service

# Sale API Blueprint Configuration
sale_bp = Blueprint("sales", __name__, url_prefix="/api/sales")


# Retrieve all sales transactions
@sale_bp.route("/", methods=["GET"])
def get_sales():
    sales = sale_service.get_all_sales()
    return jsonify(sale_headers_schema.dump(sales)), 200


# Retrieve a specific transaction by ID
@sale_bp.route("/<uuid:sale_id>", methods=["GET"])
def get_sale(sale_id):
    sale = sale_service.get_sale_by_id(sale_id)

    if sale is None:
        return jsonify({"Error": "Sale not found"}), 404

    return jsonify(sale_header_schema.dump(sale)), 200


# Create a new sales transaction
@sale_bp.route("/", methods=["POST"])
def create_sale():
    try:    #Validate incoming transaction data before creating  the Sale Header
        data = sale_header_schema.load(request.get_json())
        sale = sale_service.create_sale(data)

        return jsonify(sale_header_schema.dump(sale)), 201

    except ValidationError as error:
        return jsonify({"Errors": error.messages}), 400


# Retrieve all items associated with Sales Transaction
@sale_bp.route("/<uuid:sale_id>/items", methods=["GET"])
def get_sale_items(sale_id):
    items = sale_service.get_sale_items(sale_id)

    return jsonify(sale_items_schema.dump(items)), 200


# Add a product to an existing sale transaction
@sale_bp.route("/<uuid:sale_id>/items", methods=["POST"])
def add_sale_item(sale_id):
    try:        #Associate the Sale Item with the Sale heADER SPECIFIED INTHE url
        data = request.get_json()
        data["sale_id"] = sale_id

        #Validate the Sale Item before creating the database record
        validated_data = sale_item_schema.load(data)

        sale_item = sale_service.create_sale_item(validated_data)

        return jsonify(sale_item_schema.dump(sale_item)), 201

    except ValidationError as error:
        return jsonify({"Errors": error.messages}), 400