"""
Flask Application for Goal Management.

This app provides endpoints to manage user goals, including creating, retrieving,
and validating goals using Pydantic models. It integrates with MongoDB as the database.

Features:
- Swagger UI for API documentation.
- Health check endpoint for service status.
- Goal submission with validation using Pydantic.
- MongoDB integration for storing and retrieving goals.

Dependencies:
- Flask
- Flask-Swagger-UI
- Pydantic
- MongoDB
- python-dotenv
"""

from flask import Flask, jsonify, request

from flask_swagger_ui import get_swaggerui_blueprint
from flask_cors import CORS
from dotenv import load_dotenv
from pymongo import MongoClient
from bson import json_util
from pydantic import BaseModel, ValidationError, StrictBool
from typing import List
from bson.objectid import ObjectId
import os

app = Flask(__name__)

CORS(app, resources={r"/*": {"origins": "*"}},
     methods="GET,HEAD,POST,OPTIONS,PUT,PATCH,DELETE")

SWAGGER_URL = "/docs" # URL for exposing Swagger UI (without trailing '/')
API_URL = "/static/openapi.json"
swaggerui_blueprint = get_swaggerui_blueprint(SWAGGER_URL, API_URL)
app.register_blueprint(swaggerui_blueprint, url_prefix=SWAGGER_URL)

load_dotenv()

def get_db():
    """
    Retrieve a MongoDB database connection.
    The connection URI and database name are read from environment variables MONGO_URI and MONGO_DB, respectively.

    Returns:
        Database: The MongoDB database object.
    """
    mongo_uri = os.getenv('MONGO_URI')
    mongo_db = os.getenv('MONGO_DB')
    client = MongoClient(mongo_uri)
    db = client[mongo_db]
    return db

mongo_uri = os.getenv('MONGO_URI')
mongo_db = os.getenv('MONGO_DB')

client = MongoClient(mongo_uri)
db = client[mongo_db]

class ScheduleItem(BaseModel):
    """
    Represents a schedule item for a goal.

    Attributes:
        day (str): The day of the week for the schedule item.
        completed (bool): Indicates if the schedule item is completed.
    """
    day: str
    completed: StrictBool

class Goal(BaseModel):
    """
    Represents a user goal.

    Attributes:
        user (str): The user ID associated with the goal.
        goal_name (str): The name of the goal.
        exercise_type (str): The type of exercise for the goal.
        schedule (List[ScheduleItem]): A list of schedule items for the goal.
    """
    user: str
    goal_name: str
    exercise_type: str
    schedule: List[ScheduleItem]

@app.route("/health", methods=["GET"])
def health_check():
    """
    Health check endpoint to verify the service status.
    """
    return jsonify({"status": "ok"}), 200

# Example route to insert a goal
@app.route("/example", methods=["POST"])
def create_example_goal():
    """Create an example goal in the database."""

    db = get_db()
    example_goal = {"title": "Example Goal", "completed": False}
    db.example_goals.insert_one(example_goal)
    return jsonify({"message": "Goal created successfully"}), 201


@app.route("/goals/add", methods=["POST"])
# @cross_origin(origins="http://localhost:3000")
def add_goal():
    """
    Submit a new goal to the database.

    The request body should be a JSON object adhering to the Goal schema.

    Returns:
        Response: A success message if the goal is added, or an error message if validation fails.
    """

    try:
        db = get_db()
        goal = Goal(**request.json)
        db.goals.insert_one(goal.model_dump())
        return jsonify({"message": "Goal added successfully"}), 201
    except ValidationError as e: # This is a Pydantic error
        return jsonify({"error": e.errors()}), 422
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Get All Goals for a specific user
@app.route("/goals", methods=["GET"])
def get_all_goals():
    """
    Retrieve all goals for a specific user.

    Query Parameters:
        user (str): The username to filter goals by.

    Returns:
        Response: A JSON array of goals for the specified user, or an error message if no user is provided.
                  If no goals exist for the user, a 404 status code is returned.
    """

    try:
        db = get_db()
        goals_collection = db.goals
        user_id = request.args.get("user")

        if not user_id:
            return jsonify({"error": "User ID is required"}), 400

        # Query the MongoDB database to get goals for the specified user
        goals = list(goals_collection.find({"user": user_id}))

        if not goals:
            return jsonify({"message": "No goals found for this user"}), 404

        for goal in goals:
            goal["_id"] = str(goal["_id"])

        return jsonify(goals), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)

