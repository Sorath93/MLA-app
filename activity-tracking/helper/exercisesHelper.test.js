const { getAllExercises } = require('./exercisesHelper');
const Exercise = require('../models/exercise.model'); // Adjust the path to your model

jest.mock('../models/exercise.model', () => ({
  find: jest.fn(),
}));

describe('getAllExercises', () => {
  it('should return a list of exercises when Exercise.find resolves', async () => {
    const mockExercises = [
      { name: 'Push-up', duration: 30 },
      { name: 'Squat', duration: 45 },
    ];
    Exercise.find.mockResolvedValue(mockExercises);

    const result = await getAllExercises();

    expect(result).toEqual(mockExercises);
    expect(Exercise.find).toHaveBeenCalledTimes(1);
  });
});
