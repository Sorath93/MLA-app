import React, { useState, useEffect } from "react";
import { Button } from "react-bootstrap";
import Form from "react-bootstrap/Form";
import moment from "moment";
import "./journal.css";
import { useNavigate } from "react-router-dom";

const Goals = ({ currentUser }) => {
  const navigate = useNavigate();

  const [exercises, setExercises] = useState([]);

  const goals = [
    "Do a morning run twice a week",
    "Weightlifting after work ",
    "Go to a weekend yoga class",
  ];

  const goToCreateGoalPage = () => {
    console.log("Redirecting to create a goal page");
    navigate("/create-goal");
  };

  const goToGoalPage = () => {
    console.log("Redirecting to goal page");
    navigate("/goal");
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
                  alignContent: "center",
                }}
              >
                <Form.Check type="checkbox" id={index} label={goal} />
                <Button className="button-small" onClick={goToGoalPage}>
                  Go to goal
                </Button>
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
