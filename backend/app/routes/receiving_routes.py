"""
Receiving Routes:Defines the REST API endpoints for creating and retrieving
receivings transactions and their associated receiving items.
"""

from flask import Blueprint, request, jsonify
from marshmallow import ValidationError

from app.schemas.receiving_header_schema import (
    receiving_header_schema,
    receiving_headers_schema
)

from app.schemas.receiving_item_schema import (
    receiving_item_schema,
    receiving_items_schema
)

from app.services import receiving_service

# receiving API Blueprint Configuration
receiving_bp = Blueprint("receivings", __name__, url_prefix="/api/receivings")


# Retrieve all receivings transactions
@receiving_bp.route("/", methods=["GET"])
def get_receivings():
    receivings = receiving_service.get_all_receivings()
    return jsonify(receiving_headers_schema.dump(receivings)), 200


# Retrieve a specific transaction by ID
@receiving_bp.route("/<uuid:receiving_id>", methods=["GET"])
def get_receiving(receiving_id):
    receiving = receiving_service.get_receiving_by_id(receiving_id)

    if receiving is None:
        return jsonify({"Error": "receiving not found"}), 404

    return jsonify(receiving_header_schema.dump(receiving)), 200


# Create a new receivings transaction
@receiving_bp.route("/", methods=["POST"])
def create_receiving():
    try:    #Validate incoming transaction data before creating  the receiving Header
        data = receiving_header_schema.load(request.get_json())
        receiving = receiving_service.create_receiving(data)

        return jsonify(receiving_header_schema.dump(receiving)), 201

    except ValidationError as error:
        return jsonify({"Errors": error.messages}), 400


# Retrieve all items associated with receivings Transaction
@receiving_bp.route("/<uuid:receiving_id>/items", methods=["GET"])
def get_receiving_items(receiving_id):
    items = receiving_service.get_receiving_items(receiving_id)

    return jsonify(receiving_items_schema.dump(items)), 200


# Add a product to an existing receiving transaction
@receiving_bp.route("/<uuid:receiving_id>/items", methods=["POST"])
def add_receiving_item(receiving_id):
    try:        #Associate the receiving Item with the receiving heADER SPECIFIED INTHE url
        data = request.get_json()
        data["receiving_id"] = receiving_id

        #Validate the receiving Item before creating the database record
        validated_data = receiving_item_schema.load(data)

        receiving_item = receiving_service.create_receiving_item(validated_data)

        return jsonify(receiving_item_schema.dump(receiving_item)), 201

    except ValidationError as error:
        return jsonify({"Errors": error.messages}), 400