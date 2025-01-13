import React, { useState } from 'react';
import { Button, Form } from 'react-bootstrap';
import { trackExercise } from '../api';
import 'bootstrap/dist/css/bootstrap.min.css';
import IconButton from '@material-ui/core/IconButton';
import DirectionsRunIcon from '@material-ui/icons/DirectionsRun';
import BikeIcon from '@material-ui/icons/DirectionsBike';
import PoolIcon from '@material-ui/icons/Pool';
import FitnessCenterIcon from '@material-ui/icons/FitnessCenter';
import OtherIcon from '@material-ui/icons/HelpOutline';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { Tooltip } from '@material-ui/core';

const muscleGroups = {
  Chest: [
    'Bench Press',
    'Chest Fly',
    'Incline Bench Press',
    'Pec Deck Fly',
    'Push-up',
  ],
  Back: [
    'Bent-Over Row',
    'Lat Pulldown',
    'Pull-up',
    'Seated Row',
    'Single-Arm Dumbbell Row',
  ],
  Shoulders: [
    'Dumbbell Lateral Raise',
    'Overhead Press',
    'Rear Delt Fly',
    'Shoulder Press',
    'Upright Row',
  ],
  Arms: [
    'Bicep Curl',
    'Close-Grip Bench Press',
    'Hammer Curl',
    'Tricep Dip',
    'Tricep Pushdown',
  ],
  Legs: ['Calf Raise', 'Leg Curl', 'Leg Extension', 'Leg Press', 'Squat'],
  Core: [
    'Bicycle Crunch',
    'Hanging Leg Raise',
    'Plank',
    'Russian Twist',
    'Sit-up',
  ],
};

const allStrengthExercises = Object.values(muscleGroups).flat().sort();

const TrackExercise = ({ currentUser }) => {
  const [state, setState] = useState({
    exerciseType: '',
    description: '',
    duration: '',
    date: new Date(),
    distance: '',
    muscleGroup: '',
    strengthExercise: '',
    reps: '',
  });
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [errors, setErrors] = useState([]);

  const resetForm = (exerciseType) => {
    setState({
      exerciseType,
      description: '',
      duration: '',
      date: new Date(),
      distance: '',
      muscleGroup: '',
      strengthExercise: '',
      reps: '',
    });
    setErrorMessage('');
    setErrors([]);
    setMessage('');
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    // Create a copy of the state and only include relevant fields
    const {
      exerciseType,
      description,
      duration,
      date,
      distance,
      muscleGroup,
      strengthExercise,
      reps,
    } = state;
    let dataToSubmit = {
      username: currentUser,
      exerciseType,
      description,
      duration,
      date,
    };

    // Submit fields conditionally based on exercise type
    if (
      exerciseType === 'Running' ||
      exerciseType === 'Cycling' ||
      exerciseType === 'Swimming'
    ) {
      dataToSubmit = { ...dataToSubmit, distance };
    }
    if (exerciseType === 'Gym') {
      dataToSubmit = { ...dataToSubmit, muscleGroup, strengthExercise, reps };
    }

    try {
      const response = await trackExercise(dataToSubmit);
      console.log(response.data);

      setState({
        exerciseType: '',
        description: '',
        duration: '',
        date: new Date(),
        distance: '',
        muscleGroup: '',
        strengthExercise: '',
        reps: '',
      });

      setMessage('Activity logged successfully! Well done!');
      setErrors([]); // Clear any previous errors
      setTimeout(() => setMessage(''), 2000);
    } catch (error) {
      console.error(
        'There was an error logging your activity!',
        //error.response.data.errors
        error
      );

      if (error.response?.data?.errors) {
        setErrors(error.response.data.errors); // Display validation errors
      } else {
        setErrorMessage('There was an error logging your activity.');
      }
    }
  };

  const handleMuscleGroupChange = (e) => {
    setState({ ...state, muscleGroup: e.target.value, strengthExercise: '' });
  };

  const handleStrengthExerciseChange = (e) => {
    setState({ ...state, strengthExercise: e.target.value });
  };

  const getFilteredExercises = () => {
    if (!state.muscleGroup || state.muscleGroup === 'All') {
      return allStrengthExercises;
    }
    return muscleGroups[state.muscleGroup];
  };

  return (
      <div>
        <h1>Track exercise</h1>
        <Form onSubmit={onSubmit} style={{maxWidth: '400px', margin: 'auto'}}>
            <Form.Group controlId="formDate" className="form-margin">
              <Form.Label
                  htmlFor="date-picker">Date:</Form.Label> {/* Use htmlFor to associate the label */}
              <DatePicker
                  id="date-picker" // Add id to the DatePicker to link it with the label
                  selected={state.date}
                  onChange={(date) => setState({...state, date})}
                  dateFormat="yyyy/MM/dd"
                  aria-labelledby="formDate" // Link the label for better accessibility
              />
            </Form.Group>

          <div style={{marginBottom: '20px'}}>
            <Tooltip title='Running'>
              <IconButton
                  aria-label='Running'
                  color={state.exerciseType === 'Running' ? 'primary'
                      : 'default'}
                  onClick={() => resetForm('Running')}
              >
                <DirectionsRunIcon fontSize='large'/>
              </IconButton>
            </Tooltip>
            <Tooltip title='Cycling'>
              <IconButton
                  aria-label='Cycling'
                  color={state.exerciseType === 'Cycling' ? 'primary'
                      : 'default'}
                  onClick={() => resetForm('Cycling')}
              >
                <BikeIcon fontSize='large'/>
              </IconButton>
            </Tooltip>
            <Tooltip title='Swimming'>
              <IconButton
                  aria-label='Swimming'
                  color={state.exerciseType === 'Swimming' ? 'primary'
                      : 'default'}
                  onClick={() => resetForm('Swimming')}
              >
                <PoolIcon fontSize='large'/>
              </IconButton>
            </Tooltip>
            <Tooltip title='Gym'>
              <IconButton
                  aria-label='Gym'
                  color={state.exerciseType === 'Gym' ? 'primary' : 'default'}
                  onClick={() => resetForm('Gym')}
              >
                <FitnessCenterIcon fontSize='large'/>
              </IconButton>
            </Tooltip>
            <Tooltip title='Other'>
              <IconButton
                  aria-label='Other'
                  color={state.exerciseType === 'Other' ? 'primary' : 'default'}
                  onClick={() => resetForm('Other')}
              >
                <OtherIcon fontSize='large'/>
              </IconButton>
            </Tooltip>
          </div>
          {state.exerciseType && (
              <>
                <Form.Group
                    controlId='description'
                    style={{marginBottom: '20px'}}
                >
                  <Form.Label>Description:</Form.Label>
                  <Form.Control
                      as='textarea'
                      rows={3}
                      required
                      value={state.description}
                      onChange={(e) =>
                          setState({...state, description: e.target.value})
                      }
                  />
                </Form.Group>

                <Form.Group controlId='duration' style={{marginBottom: '20px'}}>
                  <Form.Label>Duration (in minutes):</Form.Label>
                  <Form.Control
                      type='number'
                      min='0'
                      required
                      value={state.duration}
                      onChange={(e) =>
                          setState({...state, duration: e.target.value})
                      }
                  />
                </Form.Group>
              </>
          )}

          {/* Conditionally render the distance field for running */}
          {(state.exerciseType === 'Running' ||
              state.exerciseType === 'Cycling') && (
              <Form.Group
                  controlId='distance'
                  style={{
                    marginBottom: '20px',
                    maxWidth: '100px',
                    marginLeft: 'auto',
                    marginRight: 'auto',
                  }}
              >
                <Form.Label>Distance (km):</Form.Label>
                <Form.Control
                    type='number'
                    min='0'
                    value={state.distance}
                    required
                    onChange={(e) => setState(
                        {...state, distance: e.target.value})}
                />
              </Form.Group>
          )}

          {state.exerciseType === 'Swimming' && (
              <Form.Group
                  controlId='distance'
                  style={{
                    marginBottom: '20px',
                    maxWidth: '100px',
                    marginLeft: 'auto',
                    marginRight: 'auto',
                  }}
              >
                <Form.Label>Distance (meters):</Form.Label>
                <Form.Control
                    type='number'
                    value={state.distance}
                    min='0'
                    required
                    onChange={(e) => setState(
                        {...state, distance: e.target.value})}
                />
              </Form.Group>
          )}

          {state.exerciseType === 'Gym' && (
              <>
                <Form.Group
                    controlId='muscleGroup'
                    style={{marginBottom: '20px'}}
                >
                  <Form.Label>Muscle Group:</Form.Label>
                  <Form.Control
                      as='select'
                      value={state.muscleGroup}
                      required
                      onChange={handleMuscleGroupChange}
                  >
                    <option value=''>Select Muscle Group</option>
                    <option value='All'>All</option>
                    {Object.keys(muscleGroups).map((group) => (
                        <option key={group} value={group}>
                          {group}
                        </option>
                    ))}
                  </Form.Control>
                </Form.Group>

                <Form.Group
                    controlId='strengthExercise'
                    style={{marginBottom: '20px'}}
                >
                  <Form.Label>Strength Exercise:</Form.Label>
                  <Form.Control
                      as='select'
                      value={state.exercise}
                      required
                      onChange={handleStrengthExerciseChange}
                  >
                    <option value=''>Select Strength Exercise</option>
                    {getFilteredExercises().map((strengthExercise) => (
                        <option key={strengthExercise} value={strengthExercise}>
                          {strengthExercise}
                        </option>
                    ))}
                  </Form.Control>
                </Form.Group>
                <Form.Group
                    controlId='Reps'
                    style={{
                      marginBottom: '20px',
                      maxWidth: '100px',
                      marginLeft: 'auto',
                      marginRight: 'auto',
                    }}
                >
                  <Form.Label>Reps:</Form.Label>
                  <Form.Control
                      type='number'
                      min='0'
                      value={state.reps}
                      required
                      onChange={(e) => setState(
                          {...state, reps: e.target.value})}
                  />
                </Form.Group>
              </>
          )}
          {state.exerciseType && (
              <Button variant='success' type='submit'>
                Save activity
              </Button>
          )}
        </Form>
        {message && <p style={{color: 'green'}}>{message}</p>}
        {errorMessage && <p style={{color: 'red'}}>{errorMessage}</p>}
        {errors.length > 0 && (
            <ul>
              {errors.map((error, index) => (
                  <li key={index} style={{color: 'red'}}>
                    {error.message}
                  </li>
              ))}
            </ul>
        )}
      </div>
  );
};

export default TrackExercise;
