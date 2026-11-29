import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Header } from './Header';

describe('header on small screens', () => {
  const openMenu = () => {
    render(<Header />);
    const toggle = screen.getByRole('button', { name: 'Open menu' });
    fireEvent.click(toggle);
    return { toggle, menu: document.getElementById('mobile-menu')! };
  };

  it('opens a menu with every section', () => {
    render(<Header />);
    const toggle = screen.getByRole('button', { name: 'Open menu' });
    const menu = document.getElementById('mobile-menu')!;

    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(menu).not.toBeVisible();

    fireEvent.click(toggle);

    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(toggle).toHaveAccessibleName('Close menu');
    expect(within(menu).getAllByRole('button').map((button) => button.textContent)).toEqual([
      'About',
      'Timeline',
      'Projects',
      'Skills',
      'Contact',
    ]);
  });

  it('scrolls to the chosen section and closes', () => {
    const section = document.body.appendChild(document.createElement('section'));
    section.id = 'projects';
    section.scrollIntoView = vi.fn();
    const { menu } = openMenu();

    fireEvent.click(within(menu).getByRole('button', { name: 'Projects' }));

    expect(section.scrollIntoView).toHaveBeenCalled();
    expect(menu).not.toBeVisible();
    section.remove();
  });

  it('closes on Escape and returns focus to the toggle', () => {
    const { toggle, menu } = openMenu();

    fireEvent.keyDown(document, { key: 'Escape' });

    expect(menu).not.toBeVisible();
    expect(toggle).toHaveFocus();
  });

  it('keeps the theme toggle outside the desktop-only links', () => {
    render(<Header />);

    expect(screen.getByRole('button', { name: /switch to/i }).closest('.hidden')).toBeNull();
  });
});
