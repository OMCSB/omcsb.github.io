import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { projectsData } from '@/data/projects';
import { Projects } from './Projects';

describe('selected work', () => {
  it('shows every case study in order', () => {
    render(<Projects />);

    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Selected work');
    expect(screen.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent)).toEqual([
      'Smoother insurance claims',
      'Less time on clinical paperwork',
      'Protecting patient privacy',
      'Documentation tools for partners',
      'Inventory and sales desktop app',
      'Finn, a personal fund manager',
      'P2ych3, a malicious link detector',
    ]);
  });

  it('says whose work each card is', () => {
    render(<Projects />);

    expect(screen.getAllByText('CareDoct')).toHaveLength(4);
    expect(screen.getAllByText('Client project')).toHaveLength(1);
    expect(screen.getAllByText('Personal project')).toHaveLength(2);
  });

  it('lists no technologies for employer work', () => {
    const employer = projectsData.filter((project) => project.label === 'CareDoct');

    expect(employer).toHaveLength(4);
    expect(employer.flatMap((project) => project.tech)).toEqual([]);
  });

  it('links no source for client work', () => {
    const client = projectsData.find((project) => project.label === 'Client project');

    expect(client).toBeDefined();
    expect(client?.repoUrl).toBeUndefined();
  });

  it('states where Finn is heading', () => {
    expect(projectsData.find((project) => project.id === 'finn')?.description).toContain(
      'Your very own hedge fund',
    );
  });

  it('links only to the public source', () => {
    render(<Projects />);

    const link = screen.getByRole('link');
    expect(link).toHaveAccessibleName('Source for P2ych3, a malicious link detector');
    expect(link).toHaveAttribute('href', 'https://github.com/OMCSB/P2ych3-Malicious-URL-Detector');
  });
});
