"""
Application Entry Point: Creates the Flask application, provides a database connectivity
test endpoint, and starts the development server.
"""

#Import the flask application Factory

from app import create_app

#Import the shared database instance and SQLALchemy text utility
from app.extensions import db
from sqlalchemy import text

#Create the flask Application using the application factory
app = create_app()


#Database connectivity Test
#Verifying if application can connect successfully with the database
@app.route("/test-db")
def test_db():
    try:
        db.session.execute(text("SELECT 1"))
        return {"message": "Database connection successful!"}
    except Exception as e:
        #Return the database error if the connection fail
        return {"error": str(e)}, 500


#Start the Flask development server when this file is executed directly
if __name__ == "__main__":
    app.run(debug=True, port=5001)
