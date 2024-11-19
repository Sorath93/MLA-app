const mongoose = require('mongoose');
const { Schema } = mongoose;

const exerciseSchema = new Schema(
  {
    username: { type: String, required: true },
    exerciseType: {
      type: String,
      required: true,
      enum: ['Running', 'Cycling', 'Swimming', 'Gym', 'Other'],
    },
    description: { type: String, required: false },
    duration: {
      type: Number,
      required: true,
      validate: {
        validator: Number.isInteger,
        message: 'Duration should be an integer.',
      },
      min: [1, 'Duration should be positive.'],
    },
    date: { type: Date, required: true },
    distance: {
      type: Number,
      required: false,
      min: [1, 'Distance should be positive.'],
    },
    muscleGroup: {
      type: String,
      required: false,
    },
    strengthExercise: {
      type: String,
      required: false,
    },
    reps: {
      type: Number,
      required: false,
      min: [1, 'Reps should be positive.'],
    },
  },
  { timestamps: true }
);

const Exercise = mongoose.model('Exercise', exerciseSchema);

module.exports = Exercise;
