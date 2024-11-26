import React, { useState, useEffect } from "react";
import axios from "axios";
import { Button } from "react-bootstrap";
import Form from "react-bootstrap/Form";
import moment from "moment";
import "./journal.css";
import config from "../config";
import { useNavigate } from "react-router-dom";

const Goals = ({ currentUser }) => {
  const navigate = useNavigate();

  const [startDate, setStartDate] = useState(moment().startOf("week").toDate());
  const [endDate, setEndDate] = useState(moment().endOf("week").toDate());
  const [exercises, setExercises] = useState([]);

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

  const goToPreviousWeek = () => {
    setStartDate(
      moment(startDate).subtract(1, "weeks").startOf("week").toDate()
    );
    setEndDate(moment(endDate).subtract(1, "weeks").endOf("week").toDate());
  };

  const goToNextWeek = () => {
    setStartDate(moment(startDate).add(1, "weeks").startOf("week").toDate());
    setEndDate(moment(endDate).add(1, "weeks").endOf("week").toDate());
  };

  const goToCreateGoalPage = () => {
    console.log("Redirecting to create a goal page");
    navigate("/create-goal");
  };

  return (
    <div className="journal-container">
      <h4>Weekly Goals</h4>
      <br></br>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: "20px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "15px",
            width: "25%",
          }}
        >
          <Button className="button-small" onClick={goToCreateGoalPage}>
            Create a new goal
          </Button>
          <Button className="button-small">Clear all goals</Button>
        </div>
      </div>
      <ul>
        {goals && goals.length > 0 ? (
          goals.map((goal, index) => (
            <li key={index} className="exercise-journal-data">
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                {goal}
                <Form.Check type="checkbox" id={index} />
              </div>
            </li>
          ))
        ) : (
          <li>No exercises found for this period.</li>
        )}
      </ul>
    </div>
  );
};

export default Goals;
