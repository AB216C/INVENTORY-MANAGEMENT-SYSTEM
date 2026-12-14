"""
Application Main Factory
-------------------
Creates and configures the Flask application, initializes database
connectivity, enables cross-origin requests, and registers API routes.
"""

#Import environment and Flask Appplication configuration tools
import os
from flask import Flask
from dotenv import load_dotenv
from flask_cors import CORS

#import the shared SQLAlchemy database instance
from app.extensions import db

#Import Product, Customer, and Supplier modles so SQLAlchemy registers them with the database metadata
from app.models.product import Product
from app.models.customer import Customer
from app.models.supplier import Supplier

#Import sales modles so SQLAlchemy registers them with the database metadata
from app.models.sale_header import SaleHeader
from app.models.sale_item import SaleItem

#Import Receiving modles so SQLAlchemy registers them with the database metadata
from app.models.receiving_header import ReceivingHeader
from app.models.receiving_item import ReceivingItem

#Load environment variables from the .env file
load_dotenv()

def create_app():

    #Initializing Flask Application
    app = Flask(__name__)

    #Allow requests from the configured Expo development servers
    CORS(app, resources={
        r"/api/*":{"origins":["http://localhost:8081",
                            "http://localhost:8082",
                            "http://localhost:8083",
                            "http://localhost:8084"]}
    })

    #Configure the database connection using the environment vaarialble
    app.config["SQLALCHEMY_DATABASE_URI"] = os.getenv("DATABASE_URL")
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False


    #Connect the SQLAlchemy database instance to the Flask application
    db.init_app(app)

    #Register product api routes
    
    from app.routes.product_routes import product_bp
    app.register_blueprint(product_bp)

    #Register customer api routes
    
    from app.routes.customer_routes import customer_bp

    app.register_blueprint(customer_bp)

    #Register supplier api routes
    
    from app.routes.supplier_routes import supplier_bp

    app.register_blueprint(supplier_bp)

    #Register Sale API routes for sale headers and sale items

    from app.routes.sale_routes import sale_bp
    app.register_blueprint(sale_bp)

    #Register receiving API routes for Receiving headers and Receiving items

    from app.routes.receiving_routes import receiving_bp
    app.register_blueprint(receiving_bp)


    #Return Full configured Flask Application

    return app











