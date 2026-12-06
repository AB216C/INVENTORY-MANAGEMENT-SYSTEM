import os

from flask import Flask
from dotenv import load_dotenv
from flask_cors import CORS

from app.extensions import db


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

    #Regiser created product model--> Schema --> Service --> routes to the application
    
    from app.routes.product_routes import product_bp
    app.register_blueprint(product_bp)



    #Regiser created customer model--> Schema --> Service --> routes to the application
    
    from app.routes.customer_routes import customer_bp

    app.register_blueprint(customer_bp)


    return app











