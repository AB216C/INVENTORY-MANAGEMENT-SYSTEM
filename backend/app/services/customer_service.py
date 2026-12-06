from app.extensions import db
from app.models.customer import Customer

def get_all_customers():
    return Customer.query.order_by(Customer.cust_name).all()

def get_customer_by_id(customer_id):
    return db.session.get(Customer,customer_id)

def create_customer(data):
    customer = Customer(**data)

    db.session.add(customer)
    db.session.commit()

    return customer

def update_customer(customer_id, data):
    customer = get_customer_by_id(customer_id)

    if customer is None:
        return None

    for key, value in data.items():
        setattr(customer, key , value)

    db.session.commit()

    return customer

def delete_customer(customer_id):
    customer = get_customer_by_id(customer_id)

    if customer is None:
        return False

    db.session.delete(customer)
    db.session.commit()


    return True



