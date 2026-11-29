import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MoreWork } from './MoreWork';

describe('more work', () => {
  it('links to the other public work in order', () => {
    render(<MoreWork />);

    expect(screen.getAllByRole('link').map((link) => [link.textContent, link.getAttribute('href')])).toEqual([
      ["RAG's Studio website", 'https://rags.studio'],
      ['Java car rental system', 'https://github.com/OMCSB/Car_Rental_System'],
      ['C++ data structures coursework', 'https://github.com/OMCSB/DSTR'],
      ['x86 assembly inventory system', 'https://github.com/OMCSB/TASM-Inventory_Management_System'],
      ['Plant disease classifier', 'https://github.com/OMCSB/plant-disease-identifier'],
    ]);
  });
});
