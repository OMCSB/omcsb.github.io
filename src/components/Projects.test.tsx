import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { projectsData } from '@/data/projects';
import { timelineData } from '@/data/timeline';
import { Projects } from './Projects';
import { TimelineModal } from './Timeline/TimelineModal';

const careDoct = timelineData.find((item) => item.company === 'CareDoct')!;

describe('published work', () => {
  it('shows every case study with the need it meets and my role', () => {
    render(<Projects />);

    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(4);
    expect(screen.getAllByText('My role:')).toHaveLength(4);
    // The partner case study has no confirmed reason yet.
    expect(screen.getAllByText('The need:')).toHaveLength(3);
  });

  it('lists no technologies for employer work', () => {
    expect([...projectsData, careDoct].flatMap((entry) => entry.tech)).toEqual([]);
  });

  it('gives each timeline entry its own id', () => {
    const ids = timelineData.map((item) => item.id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  it('omits the technology heading when an entry lists none', () => {
    render(<TimelineModal item={careDoct} isOpen onClose={() => {}} />);

    expect(screen.queryByText('Technologies Used')).not.toBeInTheDocument();
  });
});
