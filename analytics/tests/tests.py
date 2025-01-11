import unittest
from unittest.mock import patch
from app import app

class TestIndexEndpoint(unittest.TestCase):
    """Test the index, '/', endpoint"""
    def setUp(self):
        self.app = app.test_client()
        self.app.testing = True

    @patch('app.db')
    def test_index(self, mock_db):
        """Test the index endpoint"""
        mock_db.exercises.find.return_value = [{"_id": 1, "exerciseType": "Running", "duration": 30}]
        response = self.app.get('/')
        self.assertEqual(response.status_code, 200)
        self.assertIn("Running", response.data.decode())

class TestStatsEndpoint(unittest.TestCase):
    """Tests for the /stats/* endpoints in the Flask application.

    This test suite verifies the functionality of the stats endpoint,
    including data aggregation and response structure.
    """
    def setUp(self):
        self.app = app.test_client()
        self.app.testing = True

    @patch('app.db')
    def test_stats(self, mock_db):
        """Test the /stats/ endpoint and verify the response"""
        mock_db.exercises.aggregate.return_value = [
            {"username": "user1", "exercises": [{"exerciseType": "Running", "totalDuration": 30}]}
        ]
        response = self.app.get('/stats/')
        self.assertEqual(response.status_code, 200)
        self.assertIn("user1", response.data.decode())

    @patch('app.db')
    def test_user_stats(self, mock_db):
        """Test the /stats/<username> endpoint and verify the response"""
        mock_db.exercises.aggregate.return_value = [
            {"username": "user1", "exercises": [{"exerciseType": "Running", "totalDuration": 30}]}
        ]
        response = self.app.get('/stats/user1')
        self.assertEqual(response.status_code, 200)
        self.assertIn("Running", response.data.decode())

class TestWeeklyStatsEndpoint(unittest.TestCase):
    """Tests for the /stats/weekly/ endpoint in the Flask application.

    This test suite verifies the functionality of the weekly stats endpoint, including
    data aggregation and response structure.
    """
    def setUp(self):
        self.app = app.test_client()
        self.app.testing = True

    @patch('app.db')
    def test_weekly_user_stats(self, mock_db):
        """Test the /stats/weekly/ endpoint and verify the response"""
        mock_db.exercises.aggregate.return_value = [
            {"exerciseType": "Running", "totalDuration": 30}
        ]
        response = self.app.get('/stats/weekly/?user=user1&start=2023-01-01&end=2023-01-07')
        self.assertEqual(response.status_code, 200)
        self.assertIn("Running", response.data.decode())

    def test_invalid_dates(self):
        """Test the /stats/weekly/ endpoint with invalid date formats"""
        response = self.app.get('/stats/weekly/?user=user1&start=invalid-date&end=2023-01-07')
        self.assertEqual(response.status_code, 400)
        self.assertIn("Invalid date format", response.data.decode())

if __name__ == "__main__":
    unittest.main()
