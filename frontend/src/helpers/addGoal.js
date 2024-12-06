import axios from 'axios';

export async function addGoal(
  currentUser,
  goalName,
  exerciseName,
  selectedDays
) {
  return await axios.post(`http://localhost:8000/goals/add`, {
    user: currentUser,
    goal_name: goalName,
    exercise_type: exerciseName,
    schedule: selectedDays.map((day) => ({
      day,
      completed: false,
    })),
  });
}
