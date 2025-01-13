import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Goal from './goal';

const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

describe('Goal Component', () => {
  const mockCurrentUser = 'user123';

  it('should render the goal page', () => {
    render(
      <BrowserRouter>
        <Goal currentUser={mockCurrentUser} />
      </BrowserRouter>
    );

    expect(screen.getByText('Edit goal')).toBeInTheDocument();
    expect(screen.getByText('Remove goal')).toBeInTheDocument();
  });

  it('should render a list of days with checkboxes and "Remove" buttons', () => {
    render(
      <BrowserRouter>
        <Goal currentUser={mockCurrentUser} />
      </BrowserRouter>
    );

    const days = ['Monday', 'Wednesday', 'Thursday', 'Sunday'];

    days.forEach((day) => {
      expect(screen.getByText(day)).toBeInTheDocument();
    });

    const removeButtons = screen.getAllByText('Remove');
    expect(removeButtons.length).toBe(days.length);
  });
});
