from flask import Flask, jsonify, request
from dotenv import load_dotenv
from pymongo import MongoClient
from pydantic import BaseModel, ValidationError, StrictBool
from typing import List
import os

app = Flask(__name__)

load_dotenv()
mongo_uri = os.getenv('MONGO_URI')
mongo_db = os.getenv('MONGO_DB')

client = MongoClient(mongo_uri)
db = client[mongo_db]

class ScheduleItem(BaseModel):
    day: str
    completed: StrictBool

class Goal(BaseModel):
    user: str
    name: str
    exercise_type: str
    schedule: List[ScheduleItem]

@app.route("/health", methods=["GET"])
def health_check():
    return jsonify({"status": "ok"}), 200

# Example route to insert a goal
@app.route("/example", methods=["POST"])
def create_example_goal():
    example_goal = {"title": "Example Goal", "completed": False}
    db.example_goals.insert_one(example_goal)
    return jsonify({"message": "Goal created successfully"}), 201

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)

