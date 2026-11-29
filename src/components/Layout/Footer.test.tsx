import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Footer } from './Footer';

describe('footer', () => {
  it('links to GitHub, LinkedIn, email and the CV only', () => {
    render(<Footer />);

    expect(screen.getAllByRole('link').map((link) => [link.textContent, link.getAttribute('href')])).toEqual([
      ['GitHub', 'https://github.com/OMCSB'],
      ['LinkedIn', 'https://www.linkedin.com/in/gareth-glendiuz-yauwira/'],
      ['Email', 'mailto:gareth.yauwira@gmail.com'],
      ['Download CV', '/assets/CV_GarethGlendiuzY_2.pdf'],
    ]);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
