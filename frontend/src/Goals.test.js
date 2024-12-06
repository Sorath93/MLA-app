import { render, screen, fireEvent } from '@testing-library/react';
import CreateGoal from './components/create-goal';
import { BrowserRouter } from 'react-router-dom';
import Goals from './components/goals';

const mockedUsedNavigate = jest.fn();

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockedUsedNavigate,
}));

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

test('navigates to the create goals page on button click', () => {
  const { getByRole } = render(
    <BrowserRouter>
      <Goals />
    </BrowserRouter>
  );
  const button = getByRole('button', { name: /Create a new goal/i });

  fireEvent.click(button);

  expect(mockedUsedNavigate).toHaveBeenCalledWith('/create-goal');
});
