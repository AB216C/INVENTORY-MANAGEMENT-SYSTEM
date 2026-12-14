
"""
Receiving Service:Handles database operations for Receivings transactions and their
associated Receiving items using SQLAlchemy ORM.
"""

from app.extensions import db
from app.models.receiving_header import ReceivingHeader
from app.models.receiving_item import ReceivingItem


# Retrieve all Receivings transactions
def get_all_receivings():
    return ReceivingHeader.query.all()


# Retrieve one Receivings transaction by ID
def get_receiving_by_id(receiving_id):
    return db.session.get(ReceivingHeader, receiving_id)


# Create a new Receivings transaction
def create_receiving(data):
    #Create a ReceivingHeader instance using the validated transaction data
    receiving = ReceivingHeader(**data)

    db.session.add(receiving)
    db.session.commit()

    return receiving


# Retrieve all items belonging to a Receivings transaction
def get_receiving_items(receiving_id):
    return ReceivingItem.query.filter_by(receiving_id=receiving_id).all()


# Add a product to an existing Receivings transaction
def create_receiving_item(data):
    #Create the ReceivingItem instance linking a product to its Receivings transaction
    receiving_item = ReceivingItem(**data)

    db.session.add(receiving_item)
    db.session.commit()

    return receiving_item