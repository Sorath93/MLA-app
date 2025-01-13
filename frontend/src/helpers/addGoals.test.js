import axios from 'axios';
import { addGoal } from './addGoal';
import config from '../config';

jest.mock('axios');

describe('addGoal', () => {
  const mockUser = 'user123';
  const mockGoalName = 'Improve pace when running';
  const mockExerciseName = 'Running';
  const mockSelectedDays = ['Monday', 'Wednesday', 'Friday'];

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should send a POST request to the correct URL with the correct payload', async () => {
    const mockResponse = { data: { success: true } };
    axios.post.mockResolvedValue(mockResponse);

    const response = await addGoal(
      mockUser,
      mockGoalName,
      mockExerciseName,
      mockSelectedDays
    );

    expect(axios.post).toHaveBeenCalledWith(`${config.apiUrl}/goals/add`, {
      user: mockUser,
      goal_name: mockGoalName,
      exercise_type: mockExerciseName,
      schedule: [
        { day: 'Monday', completed: false },
        { day: 'Wednesday', completed: false },
        { day: 'Friday', completed: false },
      ],
    });

    expect(response).toEqual(mockResponse);
  });

  it('should handle errors from the axios post call', async () => {
    const mockError = new Error('Network error');
    axios.post.mockRejectedValue(mockError);

    await expect(
      addGoal(mockUser, mockGoalName, mockExerciseName, mockSelectedDays)
    ).rejects.toThrow('Network error');
  });
});
