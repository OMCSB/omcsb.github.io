import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import Particles from './Particles';

describe('particle background', () => {
  it('does not crash without WebGL', () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);

    expect(() => render(<Particles />)).not.toThrow();
  });
});
