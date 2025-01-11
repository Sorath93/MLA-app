"""
Flask Application for exercise statistics.

This app provides RESTful endpoints for retrieving exercise data,
user-specific statistics, and weekly summaries from a MongoDB database.

Features:
- Prometheus metrics for monitoring.
- CORS support for cross-origin requests.
- Environment variable configuration for MongoDB.

Dependencies:
- Flask
- Flask-CORS
- Flask-PyMongo
- Prometheus-Flask-Exporter
- python-dotenv
"""

from dotenv import load_dotenv
from flask import Flask, render_template, jsonify, request
from pymongo import MongoClient
from flask_pymongo import PyMongo
from flask_cors import CORS
from urllib.parse import quote_plus
from bson import json_util
from prometheus_flask_exporter import PrometheusMetrics
import traceback
import logging
import os
from datetime import datetime, timedelta

app = Flask(__name__)
metrics = PrometheusMetrics(app)
CORS(app, resources={r"/*": {"origins": "*"}},
     methods="GET,HEAD,POST,OPTIONS,PUT,PATCH,DELETE")

load_dotenv()
mongo_uri = os.getenv('MONGO_URI')
mongo_db = os.getenv('MONGO_DB')

client = MongoClient(mongo_uri)
db = client[mongo_db]

metrics.info('app_info', 'Application info', version='1.0.3')

@app.route('/')
def index():
    """
    Fetch all exercises from the database.

    Returns:
        str: A JSON string containing a list of all exercises.
    """
    exercises = db.exercises.find()
    exercises_list = list(exercises)
    return json_util.dumps(exercises_list)


@app.route('/stats/')
def stats():

    """
    Sums the total duration of each exercise type and groups the results by username.

    Returns:
        Response: A JSON object containing the aggregate statistics.
    """


    pipeline = [
        {
            "$group": {
                "_id": {
                    "username": "$username",
                    "exerciseType": "$exerciseType"
                },
                "totalDuration": {"$sum": "$duration"}
            }
        },
        {
            "$group": {
                "_id": "$_id.username",
                "exercises": {
                    "$push": {
                        "exerciseType": "$_id.exerciseType",
                        "totalDuration": "$totalDuration"
                    }
                }
            }
        },
        {
            "$project": {
                "username": "$_id",
                "exercises": 1,
                "_id": 0
            }
        }
    ]

    stats = list(db.exercises.aggregate(pipeline))
    return jsonify(stats=stats)


@app.route('/stats/<username>', methods=['GET'])
def user_stats(username):
    """
    Sums the total duration of each exercise type for a specific user.

    Args:
        username (str): The username for the user which statistics are being fetched.

    Returns:
        Response: A JSON object.
    """
    pipeline = [
        {
            "$match": {"username": username}
        },
        {
            "$group": {
                "_id": {
                    "username": "$username",
                    "exerciseType": "$exerciseType"
                },
                "totalDuration": {"$sum": "$duration"}
            }
        },
        {
            "$group": {
                "_id": "$_id.username",
                "exercises": {
                    "$push": {
                        "exerciseType": "$_id.exerciseType",
                        "totalDuration": "$totalDuration"
                    }
                }
            }
        },
        {
            "$project": {
                "username": "$_id",
                "exercises": 1,
                "_id": 0
            }
        }
    ]

    stats = list(db.exercises.aggregate(pipeline))
    return jsonify(stats=stats)


@app.route('/stats/weekly/', methods=['GET'])
def weekly_user_stats():
    """
    Retrieve weekly exercise statistics for a specific user.

    Query Parameters:
        user (str): The username for which stats are fetched.
        start (str): The start date in 'YYYY-MM-DD' format.
        end (str): The end date in 'YYYY-MM-DD' format.

    Returns:
        Response: A JSON object containing weekly statistics for the user.
        Response: An error response if the date format is invalid or an internal error occurs.

    Raises:
        ValueError: If the date format is invalid.
        Exception: If an error occurs during MongoDB query execution.
    """
    username = request.args.get('user')
    start_date_str = request.args.get('start')
    end_date_str = request.args.get('end')

    date_format = "%Y-%m-%d"
    try:
        start_date = datetime.strptime(start_date_str, date_format)
        end_date = datetime.strptime(end_date_str, date_format) + timedelta(days=1)  # Include the whole end day

        logging.info(f"Fetching weekly stats for user: {username} from {start_date} to {end_date}")
    except Exception as e:
        logging.error(f"Error parsing dates: {e}")
        return jsonify(error="Invalid date format"), 400

    pipeline = [
        {
            "$match": {
                "username": username,
                "date": {
                    "$gte": start_date,
                    "$lt": end_date
                }
            }
        },
        {
            "$group": {
                "_id": {
                    "exerciseType": "$exerciseType"
                },
                "totalDuration": {"$sum": "$duration"}
            }
        },
        {
            "$project": {
                "exerciseType": "$_id.exerciseType",
                "totalDuration": 1,
                "_id": 0
            }
        }
    ]

    try:
        stats = list(db.exercises.aggregate(pipeline))
        return jsonify(stats=stats)
    except Exception as e:
        current_app.logger.error(f"An error occurred while querying MongoDB: {e}")
        traceback.print_exc()
        return jsonify(error="An internal error occurred"), 500



if __name__ == "__main__":
    app.run(debug=True, host='0.0.0.0', port=5050)