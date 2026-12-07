"""
Application Extensions: Defines shared Flask extensions used throughout the application.

"""

from flask_sqlalchemy import SQLAlchemy

#Create a shared SQLAlchemy instance for database operations
#The Flask application is connected to this instance in create_app().

db = SQLAlchemy()



