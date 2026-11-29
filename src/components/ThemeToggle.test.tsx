import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ThemeToggle } from './ThemeToggle';

describe('theme toggle', () => {
  const root = document.documentElement;

  beforeEach(() => {
    localStorage.clear();
    root.classList.remove('dark');
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('defaults to dark even when the device prefers light', () => {
    render(<ThemeToggle />);

    expect(root).toHaveClass('dark');
  });

  it('keeps a saved light choice', () => {
    localStorage.setItem('theme', 'light');

    render(<ThemeToggle />);

    expect(root).not.toHaveClass('dark');
  });

  it('still renders dark when storage is blocked', () => {
    const blocked = () => {
      throw new Error('blocked');
    };
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked);
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked);

    render(<ThemeToggle />);

    expect(root).toHaveClass('dark');
    fireEvent.click(screen.getByRole('button', { name: 'Switch to light mode' }));
    expect(root).not.toHaveClass('dark');
  });
});
