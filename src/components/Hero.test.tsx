import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Hero } from './Hero';

vi.mock('./Particles', () => ({ default: () => <div data-testid="particles" /> }));

describe('opening section', () => {
  it('states who Gareth is', () => {
    render(<Hero />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Software people can rely on.');
    expect(
      screen.getByText(
        "Full-stack developer. Healthcare software at CareDoct, client projects through RAG's Studio.",
      ),
    ).toBeInTheDocument();
  });

  it('offers a project conversation and the CV', () => {
    const contact = document.body.appendChild(document.createElement('section'));
    contact.id = 'contact';
    contact.scrollIntoView = vi.fn();
    render(<Hero />);

    fireEvent.click(screen.getByRole('button', { name: 'Discuss a project' }));

    expect(contact.scrollIntoView).toHaveBeenCalled();
    const cv = screen.getByRole('link', { name: 'Download CV' });
    expect(cv).toHaveAttribute('href', '/assets/CV_GarethGlendiuzY_2.pdf');
    expect(cv).toHaveAttribute('download');
    contact.remove();
  });

  it('lists three facts', () => {
    render(<Hero />);

    expect(within(screen.getByRole('list')).getAllByRole('listitem').map((item) => item.textContent)).toEqual([
      'Work in use at a private hospital',
      'Computer Science (Cybersecurity) degree',
      'Open to roles and projects',
    ]);
  });

  it('shows the moving background in dark mode only', () => {
    render(<Hero />);

    expect(screen.getByTestId('particles').parentElement).toHaveClass('invisible', 'dark:visible');
  });

  it('drops the moving background when reduced motion is requested', () => {
    vi.stubGlobal('matchMedia', (query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      addEventListener() {},
      removeEventListener() {},
    }));

    render(<Hero />);

    expect(screen.queryByTestId('particles')).not.toBeInTheDocument();
  });
});
