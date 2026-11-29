import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HowIWork } from './HowIWork';

describe('how I work', () => {
  it('states three habits', () => {
    render(<HowIWork />);

    expect(
      within(screen.getByRole('list'))
        .getAllByRole('listitem')
        .map((item) => [
          within(item).getByRole('heading').textContent,
          within(item).getByRole('paragraph').textContent,
        ]),
    ).toEqual([
      [
        'Decide in writing',
        'Larger work starts with a short written plan that sets out the options and trade-offs.',
      ],
      ['Measure, then fix', 'I record how something behaves before changing it, so the fix can be checked.'],
      ['Release so it can be undone', 'Changes are reviewed first and ship with a way back.'],
    ]);
  });
});
