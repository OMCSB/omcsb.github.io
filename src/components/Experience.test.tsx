import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { experienceData } from '@/data/experience';
import { Experience } from './Experience';

describe('experience', () => {
  it('lists roles newest first with their periods', () => {
    expect(experienceData.map((item) => [item.company, item.period])).toEqual([
      ['CareDoct', 'Jan 2025 to present'],
      ["RAG's Studio", '2025 to present'],
      ['Optimization.my', 'Oct to Dec 2024'],
      ['MoneyLion Sdn. Bhd.', 'Jul to Nov 2023'],
    ]);
    expect(new Set(experienceData.map((item) => item.id)).size).toBe(experienceData.length);
  });

  it('shows the roles and education without opening anything', () => {
    const { container } = render(<Experience />);

    expect(container).toHaveTextContent('reducing manual QA by 50%');
    expect(container).toHaveTextContent('BSc Computer Science (Cybersecurity)');
    expect(container).toHaveTextContent('Asia Pacific University');
    expect(container).toHaveTextContent('2021 to 2024');
    expect(container).not.toHaveTextContent(/high availability/i);
  });

  it('groups skills without percentages', () => {
    render(<Experience />);

    const skills = screen.getByRole('region', { name: 'Skills' });
    expect(skills).not.toHaveTextContent('%');
    expect(within(skills).getByText('C#')).toBeInTheDocument();
    expect(within(skills).getByText('SQLite')).toBeInTheDocument();
  });
});
