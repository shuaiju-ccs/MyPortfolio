import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import '@testing-library/jest-dom/vitest';
import NotFound from '../pages/NotFound';

describe('NotFound page', () => {
  it('renders a link back home', () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <NotFound />
      </MemoryRouter>
    );
    expect(screen.getByRole('link')).toHaveAttribute('href', '/');
  });
});