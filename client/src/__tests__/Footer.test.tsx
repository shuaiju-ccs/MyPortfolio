import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import '@testing-library/jest-dom/vitest';
import Footer from '../components/Footer';

describe('Footer component', () => {
  it('shows the owner name', () => {
    render(<Footer />);
    expect(screen.getByText(/Shuai Ju/i)).toBeInTheDocument();
  });

  it('shows the current year', () => {
    render(<Footer />);
    const year = new Date().getFullYear().toString();
    expect(screen.getByText(new RegExp(year))).toBeInTheDocument();
  });

  it('mentions the tech stack', () => {
    render(<Footer />);
    expect(screen.getByText(/React \+ Vite \+ Tailwind/i)).toBeInTheDocument();
  });
});