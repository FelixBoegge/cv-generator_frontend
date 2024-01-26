import { render, screen } from '@testing-library/react';
import App from './App';

/**
 * Test case for rendering the App component.
 * It checks if the specified text "learn react" is present in the rendered output.
 *
 * @test {void} The test does not return any value but throws an error if the assertion fails.
 */

test('renders learn react link', () => {
  render(<App />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});
