import React, { useState, useEffect } from 'react';
import { Button } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';
import moment from 'moment';
import './journal.css';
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
    <div className='journal-container'>
      <h4>Go to a weekend yoga class</h4>
      <br></br>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          marginBottom: '20px',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '15px',
            width: '25%',
          }}
        >
          <Button className='button-small'>Edit goal</Button>
          <Button className='button-small'>Remove goal</Button>
        </div>
      </div>
      <ul style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {days &&
          days.map((day, index) => (
            <div
              style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'row',
                gap: 20,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  width: '100%',
                }}
              >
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
