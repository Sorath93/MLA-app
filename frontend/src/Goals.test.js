import { render, screen } from '@testing-library/react';
import App from './App';
import CreateGoal from './components/create-goal';

test('renders goal page correctly', () => {
  render(<CreateGoal />);
  const goalTitleElement = screen.getByText(/Weekly Goals/i);
  const createNewGoalButton = screen.getByText(/Create a new goal/i);
  const clearGoalsButton = screen.getByText(/Clear all goals/i);

  expect(goalTitleElement).toBeInTheDocument();
  expect(createNewGoalButton).toBeInTheDocument();
  expect(clearGoalsButton).toBeInTheDocument();
});
