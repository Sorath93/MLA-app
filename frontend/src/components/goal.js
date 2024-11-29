import React, { useState } from 'react';
import { Button } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';
import './goal.css';
import { useNavigate } from 'react-router-dom';

const Goal = ({ currentUser }) => {
  const navigate = useNavigate();

  const [exercises, setExercises] = useState([]);

  const goals = [
    'Do a morning run twice a week',
    'Weightlifting after work ',
    'Go to a weekend yoga class',
  ];

  const days = ['Monday', 'Wednesday', 'Thursday', 'Sunday'];

  const goToGoalPage = () => {
    console.log('Redirecting to goal page');
    navigate('/goal');
  };

  return (
    <div className='goal-container'>
      <h4>Go to a weekend yoga class</h4>
      <br></br>
      <div className='outer-button-container'>
        <div className='inner-button-container'>
          <Button className='button-small'>Edit goal</Button>
          <Button className='button-small'>Remove goal</Button>
        </div>
      </div>
      <ul className='goal-day-container'>
        {days &&
          days.map((day, index) => (
            <div className='outer-checkbox-container'>
              <div className='inner-checkbox-container'>
                <Form.Check type='checkbox' label={day} index={index} />
                <Button className='button-small'>Remove</Button>
              </div>
            </div>
          ))}
      </ul>
    </div>
  );
};

export default Goal;
