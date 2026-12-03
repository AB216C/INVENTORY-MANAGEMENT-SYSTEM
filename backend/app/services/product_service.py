from app.extensions import db
from app.models.product import Product

def get_all_products():
    return Product.query.order_by(Product.prod_name).all()

def get_product_by_id(product_id):
    return db.session.get(Product,product_id)

def create_product(data):
    product = Product(**data)

    db.session.add(product)
    db.session.commit()

    return product

def update_product(product_id, data):
    product = get_product_by_id(product_id)

    if product is None:
        return None

    for key, value in data.items():
        setattr(product, key , value)

    db.session.commit()

    return product

def delete_product(product_id):
    product = get_product_by_id(product_id)

    if product is None:
        return False

    db.session.delete(product)
    db.session.commit()


    return True



