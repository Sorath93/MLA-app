import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Button } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';
import moment from 'moment';
import './create-goal.css';
import config from '../config';
import { useNavigate } from 'react-router-dom';

const CreateGoal = ({ currentUser }) => {
  const navigate = useNavigate();

  // const [startDate, setStartDate] = useState(moment().startOf('week').toDate());
  // const [endDate, setEndDate] = useState(moment().endOf('week').toDate());
  // const [exercises, setExercises] = useState([]);
  const [goalName, setGoalName] = useState('');
  const [exerciseName, setExercise] = useState('');
  const [selectedDays, setSelectedDays] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');

  console.log(exercises);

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
      const response = await axios.post(`http://localhost:8000/goals/add`, {
        user: currentUser,
        goal_name: goalName,
        exercise_type: exerciseName,
        schedule: selectedDays.map((day) => ({
          day,
          completed: false,
        })),
      });

      if (response.status === 201) {
        console.log('New goal added successfully');
        navigate('/goals');
      }
    } catch (err) {
      console.log(err);
      setErrorMessage('There was an error logging your activity.');
    }
  };

  // const fetchExercises = async () => {
  //   try {
  //     const url = `${
  //       config.apiUrl
  //     }/stats/weekly/?user=${currentUser}&start=${moment(startDate).format(
  //       'YYYY-MM-DD'
  //     )}&end=${moment(endDate).format('YYYY-MM-DD')}`;
  //     const response = await axios.get(url);
  //     console.log('API Response:', response.data);
  //     if (response.data.stats && Array.isArray(response.data.stats)) {
  //       setExercises(response.data.stats);
  //     } else {
  //       console.error('Unexpected response structure:', response.data);
  //       setExercises([]);
  //     }
  //   } catch (error) {
  //     console.error('Failed to fetch exercises', error);
  //   }
  // };

  // useEffect(() => {
  //   fetchExercises();
  // }, [currentUser, startDate, endDate]);

  const saveGoal = () => {
    navigate('/goals');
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
