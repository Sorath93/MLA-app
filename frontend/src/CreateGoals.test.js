import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import CreateGoal from './components/create-goal';

const mockedUsedNavigate = jest.fn();

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockedUsedNavigate,
}));

test('renders create goal page correctly', () => {
  render(
    <BrowserRouter>
      <CreateGoal />
    </BrowserRouter>
  );
  const goalTitleElement = screen.getByText(/Create a weekly goal/i);
  const goalText = screen.getByText(/Goal name/i);
  const exerciseText = screen.getByText(/Exercise/i);
  const daySelectionText = screen.getByText(
    /Choose what days you would like to work towards your goal/i
  );

  expect(goalTitleElement).toBeInTheDocument();
  expect(goalText).toBeInTheDocument();
  expect(exerciseText).toBeInTheDocument();
  expect(daySelectionText).toBeInTheDocument();
});
