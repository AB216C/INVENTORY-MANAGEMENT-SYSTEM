"""
Supplier Service:Handles database operations for Supplier records.
Provides functions for retrieving, creating, updating,
and deleting Suppliers using SQLAlchemy.
"""

from app.extensions import db
from app.models.supplier import Supplier

#Retrieve all Supplier records
def get_all_suppliers():
    return Supplier.query.order_by(Supplier.supp_name).all() #Sort Supplier records alphabetically by name


#Retrieve a specific Supplier by id
def get_supplier_by_id(Supplier_id):
    return db.session.get(Supplier,Supplier_id)

#Create a new Supplier record
def create_supplier(data):
    supplier = Supplier(**data)

    db.session.add(supplier)
    db.session.commit()

    return supplier

#Update an existing Supplier record
def update_supplier(supplier_id, data):
    supplier = get_supplier_by_id(supplier_id)

    if supplier is None:
        return None
    #Update only the Supplier attributes or changes supplied in the request
    for key, value in data.items():
        setattr(supplier, key , value)

    db.session.commit()

    return supplier

#Delete an existing cusomer record
def delete_supplier(supplier_id):
    supplier = get_supplier_by_id(supplier_id)

    if supplier is None:
        return False

    db.session.delete(supplier)
    db.session.commit()


    return True



