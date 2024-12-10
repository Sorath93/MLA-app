const express = require('express');
const router = express.Router();
const Exercise = require('../models/exercise.model');
const mongoose = require('mongoose');
const Joi = require('joi');
const { getAllExercises } = require('../helper/exercisesHelper');

const exerciseSchema = Joi.object({
  username: Joi.string().required(),
  exerciseType: Joi.string()
    .valid('Running', 'Cycling', 'Swimming', 'Gym', 'Other')
    .required(),
  description: Joi.string().optional().allow(''),
  duration: Joi.number().integer().min(1).required(),
  date: Joi.date().required(),
  distance: Joi.number().when('exerciseType', {
    is: Joi.string().valid('Running', 'Cycling', 'Swimming'),
    then: Joi.number().min(1).required(),
    otherwise: Joi.forbidden(),
  }),
  strengthExercise: Joi.string().when('exerciseType', {
    is: 'Gym',
    then: Joi.string().required(),
    otherwise: Joi.forbidden(),
  }),
  reps: Joi.number()
    .integer()
    .min(1)
    .when('exerciseType', {
      is: 'Gym',
      then: Joi.number().integer().min(1).required(),
      otherwise: Joi.forbidden(), // or should this be Joi.forbidden()?
    }),
});

// GET: Retrieve all exercises
router.get('/', async (req, res) => {
  try {
    // const exercises = await Exercise.find();
    const exercises = await getAllExercises();
    res.json(exercises);
  } catch (error) {
    res.status(400).json({ error: 'Error: ' + error.message });
  }
});

// POST: Add a new exercise
router.post('/add', async (req, res) => {
  // Validate request using Joi first
  const { error, value } = exerciseSchema.validate(req.body, {
    stripUnknown: true,
    abortEarly: false,
  });
  if (error) {
    console.log('Joi Validation Error:', error.details);
    return res.status(400).json({
      errors: error.details.map((err) => ({
        field: err.path.join('.'),
        message: err.message,
      })),
    });
  }

  try {
    const newExercise = new Exercise(value);
    await newExercise.save();
    res.json({ message: 'Exercise added!' });
  } catch (error) {
    if (error.name === 'ValidationError') {
      // Extract errors in a structured format
      const errors = Object.values(error.errors).map((err) => ({
        field: err.path,
        message: err.message,
      }));
      return res.status(400).json({ errors });
    } else {
      res
        .status(500)
        .json({ error: 'An error occurred while adding the exercise' });
    }
  }
});

// GET: Retrieve an exercise by ID
router.get('/:id', async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ error: 'Invalid exercise ID' });
  }

  // The above ensures that the ID is a valid MongoDB ID before querying the database.
  // From a security perspective, this is important because it prevents attackers from sending invalid requests to the server,
  // like a query that could expose sensitive data or data that is not theirs.

  try {
    const exercise = await Exercise.findById(req.params.id);
    if (!exercise) {
      res.status(404).json({ error: 'Exercise not found' });
      return;
    }
    res.json(exercise);
  } catch (error) {
    res.status(400).json({ error: 'Error: ' + error.message });
  }
});

// DELETE: Delete an exercise by ID
router.delete('/:id', async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ error: 'Invalid exercise ID' });
  }

  try {
    const deletedExercise = await Exercise.findByIdAndDelete(req.params.id);
    if (!deletedExercise) {
      res.status(404).json({ error: 'Exercise not found' });
      return;
    }
    res.json({ message: 'Exercise deleted.' });
  } catch (error) {
    res.status(400).json({ error: 'Error: ' + error.message });
  }
});

// PUT: Update an exercise by ID
router.put('/update/:id', async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ error: 'Invalid exercise ID' });
  }

  try {
    const { username, description, duration, date } = req.body;

    if (!username || !description || !duration || !date) {
      res.status(400).json({ error: 'All fields are required' });
      return;
    }

    const exercise = await Exercise.findById(req.params.id);
    if (!exercise) {
      res.status(404).json({ error: 'Exercise not found' });
      return;
    }

    exercise.username = username;
    exercise.exerciseType = exerciseType;
    exercise.description = description;
    exercise.duration = Number(duration);
    exercise.date = new Date(date);

    await exercise.save();
    res.json({ message: 'Exercise updated!', exercise });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ error: 'An error occurred while updating the exercise' });
  }
});

module.exports = router;
