from flask import Flask, jsonify, request
from flask_swagger_ui import get_swaggerui_blueprint
from dotenv import load_dotenv
from pymongo import MongoClient
from bson import json_util
from pydantic import BaseModel, ValidationError, StrictBool
from typing import List
from bson.objectid import ObjectId
import os

app = Flask(__name__)

SWAGGER_URL = "/docs" # URL for exposing Swagger UI (without trailing '/')
API_URL = "/static/openapi.json"
swaggerui_blueprint = get_swaggerui_blueprint(SWAGGER_URL, API_URL)
app.register_blueprint(swaggerui_blueprint, url_prefix=SWAGGER_URL)

load_dotenv()

def get_db():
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
    day: str
    completed: StrictBool

class Goal(BaseModel):
    user: str
    goal_name: str
    exercise_type: str
    schedule: List[ScheduleItem]

@app.route("/health", methods=["GET"])
def health_check():
    return jsonify({"status": "ok"}), 200

# Example route to insert a goal
@app.route("/example", methods=["POST"])
def create_example_goal():
    db = get_db()
    example_goal = {"title": "Example Goal", "completed": False}
    db.example_goals.insert_one(example_goal)
    return jsonify({"message": "Goal created successfully"}), 201

# Submit a goal
@app.route("/goals/add", methods=["POST"])
def add_goal():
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
    try:
        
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


# Delete a schedule item from a goal
#@app.route("/goals/id:<int:goal_id>/schedule/day:<str:day>", methods=["DELETE"])
#def delete_schedule_item(goal_id: int, day: str):
#    db.goals.update_one({"id": goal_id}, {"$pull": {"schedule": {"day": day}}})
#    return jsonify({"message": "Schedule item for day {} in goal {} deleted".format(day, goal_id)}), 200

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)

