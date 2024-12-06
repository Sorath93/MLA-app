import { render, screen } from '@testing-library/react';
import CreateGoal from './components/create-goal';
import { BrowserRouter } from 'react-router-dom';
import Goals from './components/goals';

test('renders goal page correctly', () => {
  render(
    <BrowserRouter>
      <Goals />
    </BrowserRouter>
  );
  const goalTitleElement = screen.getByText(/Weekly Goals/i);
  const createNewGoalButton = screen.getByText(/Create a new goal/i);
  const clearGoalsButton = screen.getByText(/Clear all goals/i);

  expect(goalTitleElement).toBeInTheDocument();
  expect(createNewGoalButton).toBeInTheDocument();
  expect(clearGoalsButton).toBeInTheDocument();
});
