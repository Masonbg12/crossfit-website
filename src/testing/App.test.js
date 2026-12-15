import { render, screen } from '@testing-library/react';
import Schedule from '../components/pages/Schedule';

test('renders the weekly schedule', () => {
  render(<Schedule />);
  expect(screen.getByText('Weekly Schedule')).toBeTruthy();
});

