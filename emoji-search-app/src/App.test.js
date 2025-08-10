import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Emoji Search App heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/emoji search app/i);
  expect(headingElement).toBeInTheDocument();
});

test('renders search input from EmojiSearch component', () => {
  render(<App />);
  const inputElement = screen.getByPlaceholderText(/search emoji/i);
  expect(inputElement).toBeInTheDocument();
});
