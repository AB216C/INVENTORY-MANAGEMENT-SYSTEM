"""
Customer Service:Handles database operations for customer records.
Provides functions for retrieving, creating, updating,
and deleting customers using SQLAlchemy.
"""

from app.extensions import db
from app.models.customer import Customer

#Retrieve all Customer records
def get_all_customers():
    return Customer.query.order_by(Customer.cust_name).all() #Sort customer records alphabetically by name


#Retrieve a specific customer by id
def get_customer_by_id(customer_id):
    return db.session.get(Customer,customer_id)

#Create a new customer record
def create_customer(data):
    customer = Customer(**data)

    db.session.add(customer)
    db.session.commit()

    return customer

#Update an existing customer record
def update_customer(customer_id, data):
    customer = get_customer_by_id(customer_id)

    if customer is None:
        return None
    #Update only the customer attributes or changes supplied in the request
    for key, value in data.items():
        setattr(customer, key , value)

    db.session.commit()

    return customer

#Delete an existing cusomer record
def delete_customer(customer_id):
    customer = get_customer_by_id(customer_id)

    if customer is None:
        return False

    db.session.delete(customer)
    db.session.commit()


    return True



