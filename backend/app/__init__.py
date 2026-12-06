import os

from flask import Flask
from dotenv import load_dotenv
from flask_cors import CORS

from app.extensions import db
from app.models.sale_header import SaleHeader
from app.models.sale_item import SaleItem



load_dotenv()


def create_app():
    app = Flask(__name__)

    CORS(app, resources={
        r"/api/*":{"origins":["http://localhost:8081",
                            "http://localhost:8082",
                            "http://localhost:8083",
                            "http://localhost:8084"]}
    })

    app.config["SQLALCHEMY_DATABASE_URI"] = os.getenv("DATABASE_URL")
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

    db.init_app(app)

    #Register product model, Schema, Service, and routes with the application
    
    from app.routes.product_routes import product_bp
    app.register_blueprint(product_bp)


    #Register customer model, Schema, Service, and routes with the application
    
    from app.routes.customer_routes import customer_bp

    app.register_blueprint(customer_bp)

    #Register Sale Header and Sale Item models, Schemas, Services, and routes with the application

    from app.routes.sale_routes import sale_bp
    app.register_blueprint(sale_bp)


    return app











