import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Goals from './goals';

const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

describe('Goals Component', () => {
  const mockCurrentUser = 'user123';

  it('should render the goals page', () => {
    render(
      <BrowserRouter>
        <Goals currentUser={mockCurrentUser} />
      </BrowserRouter>
    );

    expect(screen.getByText('Weekly Goals')).toBeInTheDocument();
    expect(screen.getByText('Create a new goal')).toBeInTheDocument();
    expect(screen.getByText('Clear all goals')).toBeInTheDocument();
  });

  it('should navigate to the create goal page when "Create a new goal" button is clicked', () => {
    render(
      <BrowserRouter>
        <Goals currentUser={mockCurrentUser} />
      </BrowserRouter>
    );

    const createGoalButton = screen.getByText('Create a new goal');
    fireEvent.click(createGoalButton);

    expect(mockNavigate).toHaveBeenCalledWith('/create-goal');
  });

  it('should navigate to the goal page when "Go to goal" button is clicked', () => {
    render(
      <BrowserRouter>
        <Goals currentUser={mockCurrentUser} />
      </BrowserRouter>
    );

    const goToGoalButtons = screen.getAllByText('Go to goal');
    fireEvent.click(goToGoalButtons[0]);

    expect(mockNavigate).toHaveBeenCalledWith('/goal');
  });
});
