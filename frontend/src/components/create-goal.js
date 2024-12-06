import React, { useState } from 'react';
import { Button } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';
import moment from 'moment';
import './create-goal.css';
import config from '../config';
import { useNavigate } from 'react-router-dom';
import { addGoal } from '../helpers/addGoal';

const CreateGoal = ({ currentUser }) => {
  const navigate = useNavigate();

  const [goalName, setGoalName] = useState('');
  const [exerciseName, setExercise] = useState('');
  const [selectedDays, setSelectedDays] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');

  const days = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
  ];

  const createGoal = async (e) => {
    e.preventDefault();

    try {
      const response = await addGoal(
        currentUser,
        goalName,
        exerciseName,
        selectedDays
      );

      if (response.status === 201) {
        console.log('New goal added successfully');
        navigate('/goals');
      } else {
        setErrorMessage('There was an error logging your activity.');
      }
    } catch (err) {
      console.log(err);
      console.log('ERROR RUNNING');
      setErrorMessage('There was an error logging your activity.');
    }
  };

  const handleGoalNameChange = (e) => {
    setGoalName(e.target.value);
  };

  const handleExerciseChange = (e) => {
    setExercise(e.target.value);
  };

  const handleCheckboxChange = (day) => {
    setSelectedDays((prevSelected) =>
      prevSelected.includes(day)
        ? prevSelected.filter((d) => d !== day)
        : [...prevSelected, day]
    );
  };

  return (
    <div className='goal-container'>
      <h4>Create a weekly goal</h4>
      <br></br>
      <Form>
        <Form.Group className='mb-3' controlId='formGoalName'>
          <Form.Label>Goal name</Form.Label>
          <Form.Control
            placeholder='Enter a goal'
            onChange={handleGoalNameChange}
          />
        </Form.Group>

        <Form.Group className='mb-3' controlId='formExercise'>
          <Form.Label>Exercise</Form.Label>
          <Form.Control
            placeholder='Enter an exercise'
            onChange={handleExerciseChange}
          />
        </Form.Group>
        <div className='helper-text-container'>
          <Form.Text className='text-muted'>
            Choose what days you would like to work towards your goal
          </Form.Text>
        </div>
        <Form.Group className='mb-3' controlId='formBasicCheckbox'>
          <ul className='goal-day-container'>
            {days &&
              days.map((day, index) => (
                <div key={index} style={{ width: '35%' }}>
                  <li>
                    <Form.Check
                      type='checkbox'
                      label={day}
                      id={index}
                      onChange={() => handleCheckboxChange(day)}
                    />
                  </li>
                </div>
              ))}
          </ul>
        </Form.Group>
        <Button variant='primary' type='submit' onClick={createGoal}>
          Save goal
        </Button>
      </Form>
      {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
    </div>
  );
};

export default CreateGoal;
