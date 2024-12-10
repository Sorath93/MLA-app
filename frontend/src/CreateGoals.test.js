import { fireEvent, render, screen, act } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import CreateGoal from './components/create-goal';
import { addGoal } from './helpers/addGoal';

const mockedUsedNavigate = jest.fn();

jest.mock('axios');

jest.mock('./helpers/addGoal', () => ({
  addGoal: jest.fn(),
}));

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

test('navigates to goals page after submitting new goal', async () => {
  const mockResponse = {
    status: 201,
  };

  render(
    <BrowserRouter>
      <CreateGoal />
    </BrowserRouter>
  );

  const goalInput = screen.getByRole('textbox', { name: /Goal name/i });
  const exerciseInput = screen.getByRole('textbox', { name: /Exercise/i });
  const dayCheckbox1 = screen.getByRole('checkbox', { name: /Monday/i });
  const dayCheckbox2 = screen.getByRole('checkbox', { name: /Thursday/i });
  const submitButton = screen.getByRole('button', { name: /Save goal/i });

  addGoal.mockResolvedValue(mockResponse);

  await act(async () => {
    fireEvent.change(goalInput, { target: { value: 'Test goal' } });
    fireEvent.change(exerciseInput, { target: { value: 'Test exercise' } });

    fireEvent.click(dayCheckbox1);
    fireEvent.click(dayCheckbox2);
    fireEvent.click(submitButton);
  });

  expect(mockedUsedNavigate).toHaveBeenCalledWith('/goals');
});

test('displays error message after incorrectly submitting new goal', async () => {
  const mockResponse = {
    status: 403,
  };

  render(
    <BrowserRouter>
      <CreateGoal />
    </BrowserRouter>
  );

  const goalInput = screen.getByRole('textbox', { name: /Goal name/i });
  const exerciseInput = screen.getByRole('textbox', { name: /Exercise/i });
  const dayCheckbox1 = screen.getByRole('checkbox', { name: /Monday/i });
  const dayCheckbox2 = screen.getByRole('checkbox', { name: /Thursday/i });
  const submitButton = screen.getByRole('button', { name: /Save goal/i });

  addGoal.mockResolvedValue(mockResponse);

  await act(async () => {
    fireEvent.change(goalInput, { target: { value: 'Test goal' } });
    fireEvent.change(exerciseInput, { target: { value: 'Test exercise' } });

    fireEvent.click(dayCheckbox1);
    fireEvent.click(dayCheckbox2);
    fireEvent.click(submitButton);
  });

  const errorText = screen.getByText(
    /There was an error logging your activity/i
  );

  expect(errorText).toBeInTheDocument();
});
