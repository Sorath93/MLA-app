import { fireEvent, render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import CreateGoal from './components/create-goal';
import axios from 'axios';

const mockedUsedNavigate = jest.fn();
jest.mock('axios');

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
  render(
    <BrowserRouter>
      <CreateGoal />
    </BrowserRouter>
  );

  const mockResponse = {
    status: 201, // Simulates a successful response
    data: { message: 'Goal created successfully' }, // Optional, depending on your response structure
  };

  const goalInput = screen.getByRole('textbox', { name: /Goal name/i });
  const exerciseInput = screen.getByRole('textbox', { name: /Exercise/i });
  const dayCheckbox1 = screen.getByRole('checkbox', { name: /Monday/i });
  const dayCheckbox2 = screen.getByRole('checkbox', { name: /Thursday/i });
  const submitButton = screen.getByRole('button', { name: /Save goal/i });

  //   await userEvent.type(goalInput, 'Test goal');
  //   await userEvent.type(exerciseInput, 'Test exercise');
  await act(async () => {
    fireEvent.change(goalInput, { target: { value: 'Test goal' } });
    fireEvent.change(goalInput, { target: { value: 'Test exercise' } });

    fireEvent.click(dayCheckbox1);
    fireEvent.click(dayCheckbox2);
    fireEvent.click(submitButton);
  });

  axios.post.mockResolvedValue(mockResponse);

  expect(mockedUsedNavigate).toHaveBeenCalledWith('/goals');
});
