import React, { useState, useEffect } from "react";
import axios from "axios";
import { Button } from "react-bootstrap";
import Form from "react-bootstrap/Form";
import moment from "moment";
import "./journal.css";
import config from "../config";
import { useNavigate } from "react-router-dom";

const CreateGoal = ({ currentUser }) => {
  const navigate = useNavigate();

  const [startDate, setStartDate] = useState(moment().startOf("week").toDate());
  const [endDate, setEndDate] = useState(moment().endOf("week").toDate());
  const [exercises, setExercises] = useState([]);

  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const goals = ["Goal 1", "Goal 2", "Goal 3"];

  const fetchExercises = async () => {
    try {
      const url = `${
        config.apiUrl
      }/stats/weekly/?user=${currentUser}&start=${moment(startDate).format(
        "YYYY-MM-DD"
      )}&end=${moment(endDate).format("YYYY-MM-DD")}`;
      const response = await axios.get(url);
      console.log("API Response:", response.data);
      if (response.data.stats && Array.isArray(response.data.stats)) {
        setExercises(response.data.stats);
      } else {
        console.error("Unexpected response structure:", response.data);
        setExercises([]);
      }
    } catch (error) {
      console.error("Failed to fetch exercises", error);
    }
  };

  useEffect(() => {
    fetchExercises();
  }, [currentUser, startDate, endDate]);

  const saveGoal = () => {
    navigate("/goals");
  };

  return (
    <div className="journal-container">
      <h4>Create a weekly goal</h4>
      <br></br>
      <Form>
        <Form.Group className="mb-3" controlId="formGoalName">
          <Form.Label>Goal name</Form.Label>
          <Form.Control placeholder="Enter a goal" />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formExercise">
          <Form.Label>Exercise</Form.Label>
          <Form.Control placeholder="Enter an exercise" />
        </Form.Group>
        <Form.Group className="mb-3" controlId="formBasicCheckbox">
          <Form.Text className="text-muted mb-3">
            Choose what days you would like to work towards your goal
          </Form.Text>

          {days &&
            days.map((day, index) => (
              <div style={{ width: 5 }}>
                <Form.Check type="checkbox" label={day} index={index} />
              </div>
            ))}
        </Form.Group>
        <Button variant="primary" type="submit" onClick={saveGoal}>
          Save goal
        </Button>
      </Form>
    </div>
  );
};

export default CreateGoal;
