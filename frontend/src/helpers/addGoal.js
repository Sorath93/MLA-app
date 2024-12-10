import axios from 'axios';
import config from '../config';

export async function addGoal(
  currentUser,
  goalName,
  exerciseName,
  selectedDays
) {
  return await axios.post(`${config.apiUrl}:8000/goals/add`, {
    user: currentUser,
    goal_name: goalName,
    exercise_type: exerciseName,
    schedule: selectedDays.map((day) => ({
      day,
      completed: false,
    })),
  });
}
