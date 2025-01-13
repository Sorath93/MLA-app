import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';
import { BrowserRouter } from 'react-router-dom';

const mockedUsedNavigate = jest.fn();

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockedUsedNavigate,
}));

test('renders login page by default', () => {
  render(<App />);
  const loginElement = screen.getByText(/Login/i);
  expect(loginElement).toBeInTheDocument();
});

test('renders sign up page when navigated to', () => {
  const { getByRole } = render(<App />);
  const button = getByRole('link', { name: /Sign up/i });

  fireEvent.click(button);

  const signUpElement = screen.getByText(/Signup/i);
  expect(signUpElement).toBeInTheDocument();
});
