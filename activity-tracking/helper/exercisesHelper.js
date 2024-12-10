const Exercise = require('../models/exercise.model');

const getAllExercises = async () => {
  try {
    return await Exercise.find();
  } catch (error) {
    throw new Error('Error fetching exercises: ' + error.message);
  }
};

module.exports = { getAllExercises };
