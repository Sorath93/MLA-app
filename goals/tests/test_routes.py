import unittest
from app import app
from unittest.mock import patch, MagicMock

class AddGoalTestCase(unittest.TestCase):
    def setUp(self):

        '''
        This method is called before each test.
        It sets up the test client and patches the `get_db` function to return a mock collection.

        The reason we want to mock the database collection is to avoid making actual database calls during testing.
        These are unit tests, so we want to isolate the code we're testing from external dependencies.
        The point of these tests is to verify that the route handler behaves as expected when given certain inputs
        and it's not to test the database itself. I.e. we are not testing that the data is actually inserted into the database,
        but that the route handler is correctly running the logic on the data.
        '''

        self.app = app.test_client()  # Create a test client
        self.app.testing = True  # Enable testing mode

        # Patch `get_db` and set up a mock collection
        self.patcher = patch("app.get_db")
        self.mock_get_db = self.patcher.start()
        self.mock_collection = MagicMock()
        self.mock_get_db.goals = self.mock_collection

        # Ensure the `insert_one` method always returns `None`
        self.mock_collection.insert_one.return_value = None

    def test_success(self): # mock_insert):

        # Mock data for a valid goal
        goal_data = {
            "user": "test_user",
            "goal_name": "Test Goal",
            "exercise_type": "Running",
            "schedule": [
                {"day": "monday", "completed": True},
                {"day": "wednesday", "completed": False}
            ]
        }

        # Make a POST request to the /goals/add endpoint
        response = self.app.post("/goals/add", json=goal_data)

        # Assert the response
        self.assertEqual(response.status_code, 201)
        self.assertIn(b"Goal added successfully", response.data)

    def test_missing_name(self):

        # data with a missing "name" field
        missing_name = {
            "user": "test_user",
            "exercise_type": "Running",
            "schedule": [
                {"day": "monday", "completed": True},
                {"day": "wednesday", "completed": False}
            ]
        }

        # Make a POST request with missing data
        response = self.app.post("/goals/add", json=missing_name)

        # Assert the response
        self.assertEqual(response.status_code, 422)
        self.assertIn(b'"loc":["goal_name"]', response.data)
        self.assertIn(b'"msg":"Field required"', response.data)
        self.assertIn(b'"type":"missing"', response.data)
        #self.assertIn(b"missing_fields", response.data)

    def test_missing_user(self):

        # data with a missing "user" field
        missing_user = {
            "goal_name": "Test Goal",
            "exercise_type": "Running",
            "schedule": [
                {"day": "monday", "completed": True},
                {"day": "wednesday", "completed": False}
            ]
        }

        # Make a POST request with missing data
        response = self.app.post("/goals/add", json=missing_user)

        # Assert the response
        self.assertEqual(response.status_code, 422)
        self.assertIn(b'"loc":["user"]', response.data)
        self.assertIn(b'"msg":"Field required"', response.data)
        self.assertIn(b'"type":"missing"', response.data)

    def test_missing_exercise_type(self):

        # data with a missing "exercise_type" field
        missing_exercise_type = {
            "user": "test_user",
            "goal_name": "Test Goal",
            "schedule": [
                {"day": "monday", "completed": True},
                {"day": "wednesday", "completed": False}
            ]
        }

        # Make a POST request with missing data
        response = self.app.post("/goals/add", json=missing_exercise_type)

        # Assert the response
        self.assertEqual(response.status_code, 422)
        self.assertIn(b'"loc":["exercise_type"]', response.data)
        self.assertIn(b'"msg":"Field required"', response.data)
        self.assertIn(b'"type":"missing"', response.data)

    def test_missing_schedule(self):

        # data with a missing "schedule" field
        missing_schedule = {
            "user": "test_user",
            "goal_name": "Test Goal",
            "exercise_type": "Running"
        }

        # Make a POST request with missing data
        response = self.app.post("/goals/add", json=missing_schedule)

        # Assert the response
        self.assertEqual(response.status_code, 422)
        self.assertIn(b'"loc":["schedule"]', response.data)
        self.assertIn(b'"msg":"Field required"', response.data)
        self.assertIn(b'"type":"missing"', response.data)

    def test_missing_day(self):

            # data with a missing "day" field
            missing_day = {
                "user": "test_user",
                "goal_name": "Test Goal",
                "exercise_type": "Running",
                "schedule": [
                    {"completed": True},
                    {"day": "wednesday", "completed": False}
                ]
            }

            # Make a POST request with missing data
            response = self.app.post("/goals/add", json=missing_day)

            # Assert the response
            self.assertEqual(response.status_code, 422)
            self.assertIn(b'"loc":["schedule",0,"day"]', response.data)
            self.assertIn(b'"msg":"Field required"', response.data)
            self.assertIn(b'"type":"missing"', response.data)

    def test_missing_completed(self):

        # data with a missing "completed" field
        missing_completed = {
            "user": "test_user",
            "goal_name": "Test Goal",
            "exercise_type": "Running",
            "schedule": [
                {"day": "monday"},
                {"day": "wednesday", "completed": False}
            ]
        }

        # Make a POST request with missing data
        response = self.app.post("/goals/add", json=missing_completed)

        # Assert the response
        self.assertEqual(response.status_code, 422)
        self.assertIn(b'"loc":["schedule",0,"completed"]', response.data)
        self.assertIn(b'"msg":"Field required"', response.data)
        self.assertIn(b'"type":"missing"', response.data)

    def test_completed_field_edge_case(self):

        # data with an edge case "completed" field
        edge_case_completed = {
            "user": "test_user",
            "goal_name": "Test Goal",
            "exercise_type": "Running",
            "schedule": [
                {"day": "monday", "completed": "True"},
                {"day": "wednesday", "completed": False}
            ]
        }

        # Make a POST request with edge case data
        response = self.app.post("/goals/add", json=edge_case_completed)

        # Assert the response
        self.assertEqual(response.status_code, 422)
        self.assertIn(b'"loc":["schedule",0,"completed"]', response.data)
        self.assertIn(b'"msg":"Input should be a valid boolean"', response.data)
        self.assertIn(b'"type":"bool_type"', response.data)

    def test_add_goal_database_connection_failure(self):

        # Mock a database connection failure
        self.mock_get_db.side_effect = Exception("Database Connection Error")

        # Valid data for a goal
        goal_data = {
            "user": "test_user",
            "goal_name": "Test Goal",
            "exercise_type": "Running",
            "schedule": [
                {"day": "monday", "completed": True},
                {"day": "wednesday", "completed": False}
            ]
        }

        # Make a POST request
        response = self.app.post("/goals/add", json=goal_data)

        # Assert the response
        self.assertEqual(response.status_code, 500)
        self.assertIn(b"Database Connection Error", response.data)

    def database_insertion_failure(self):

        # Mock a database insertion failure
        self.mock_collection.insert_one.side_effect = Exception("Database Insertion Error")

        # Valid data for a goal
        goal_data = {
            "user": "test_user",
            "goal_name": "Test Goal",
            "exercise_type": "Running",
            "schedule": [
                {"day": "monday", "completed": True},
                {"day": "wednesday", "completed": False}
            ]
        }

        # Make a POST request
        response = self.app.post("/goals/add", json=goal_data)

        # Assert the response
        self.assertEqual(response.status_code, 500)
        self.assertIn(b"Database Insertion Error", response.data)

    def tearDown(self):
        self.patcher.stop()
''''
    @patch("app.db.goals.insert_one")
    def test_validation_error_for_completed_field(self, mock_insert):
        # data with an invalid "completed" field
        invalid_goal_data = {
            "user": "test_user",
            "name": "Test Goal",
            "exercise_type": "Running",
            "schedule": [
                {"day": "monday", "completed": "invalid_value"}
            ]
        }

        # Make a POST request with invalid data
        response = self.app.post("/goals/add", json=invalid_goal_data)

        # Assert the response
        self.assertEqual(response.status_code, 422)
        self.assertIn(b"type_error.strictbool", response.data)


    @patch("app.db.goals.insert_one")
    def test_add_goal_database_error(self, mock_insert):
        # Mock a database insertion failure
        mock_insert.side_effect = Exception("Database Error")

        # Valid data for a goal
        goal_data = {
            "user": "test_user",
            "name": "Test Goal",
            "exercise_type": "Running",
            "schedule": [
                {"day": "monday", "completed": True},
                {"day": "wednesday", "completed": False}
            ]
        }

        # Make a POST request
        response = self.app.post("/goals/add", json=goal_data)

        # Assert the response
        self.assertEqual(response.status_code, 500)
        self.assertIn(b"Database Error", response.data)

'''

class GetGoalsTestCase(unittest.TestCase):
    def setUp(self):
        self.app = app.test_client()
        self.app.testing = True

        self.patcher = patch("app.get_db")
        self.mock_get_db = self.patcher.start()
        self.mock_collection = MagicMock()
        #self.mock_get_db.goals = self.mock_collection
        self.mock_get_db.return_value.goals = self.mock_collection

    def test_success(self):

        # Mock data for a valid goal
        goal_data = {
            "_id": "123",
            "user": "test_user",
            "goal_name": "Test Goal",
            "exercise_type": "Running",
            "schedule": [
                {"day": "monday", "completed": True},
                {"day": "wednesday", "completed": False}
            ]
        }

        # Mock the `find` method to return the goal data
        self.mock_collection.find.return_value = [goal_data]

        response = self.app.get("/goals?user=test_user")

        self.assertEqual(response.status_code, 200)
        self.assertIn(b"Test Goal", response.data)
        self.assertIn(b"Running", response.data)
        self.assertIn(b"monday", response.data)
        self.assertIn(b"wednesday", response.data)
        self.assertIn(b"true", response.data)
        self.assertIn(b"false", response.data)

    def test_user_id_required(self):

            # Make a GET request without a user ID
            response = self.app.get("/goals")

            self.assertEqual(response.status_code, 400)
            self.assertIn(b"User ID is required", response.data)

    def test_no_goals_for_specified_user(self):

        # Mock the `find` method to return an empty list
        self.mock_collection.find.return_value = []

        response = self.app.get("/goals?user=another_user")

        self.assertEqual(response.status_code, 404)
        self.assertIn(b"No goals found for this user", response.data)

    def tearDown(self):
        self.patcher.stop()

if __name__ == "__main__":
    unittest.main()
