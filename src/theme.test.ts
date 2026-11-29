/// <reference types="node" />
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const css = readFileSync(resolve(process.cwd(), 'src/index.css'), 'utf8');

const tokens = (selector: ':root' | '.dark') => {
  const block = css.slice(css.indexOf(`${selector} {`)).split('}')[0];
  return Object.fromEntries(
    [...block.matchAll(/--([\w-]+):\s*([\d.]+) ([\d.]+)% ([\d.]+)%/g)].map(([, name, h, s, l]) => [
      name,
      [Number(h), Number(s) / 100, Number(l) / 100] as const,
    ]),
  );
};

// WCAG relative luminance of an HSL colour.
const luminance = ([h, s, l]: readonly [number, number, number]) => {
  const channel = (n: number) => {
    const k = (n + h / 30) % 12;
    const value = l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(0) + 0.7152 * channel(8) + 0.0722 * channel(4);
};

const pairs = [
  ['foreground', 'background'], ['foreground', 'card'],
  ['muted-foreground', 'background'], ['muted-foreground', 'card'], ['muted-foreground', 'muted'],
  ['accent-foreground', 'accent'], ['accent', 'background'], ['accent', 'card'],
  ['primary-foreground', 'primary'], ['destructive', 'card'], ['success', 'card'],
] as const;

describe.each([':root', '.dark'] as const)('%s colours', (selector) => {
  const theme = tokens(selector);

  it.each(pairs)('%s on %s is readable', (foreground, background) => {
    const [high, low] = [luminance(theme[foreground]), luminance(theme[background])].sort((a, b) => b - a);

    expect((high + 0.05) / (low + 0.05)).toBeGreaterThanOrEqual(4.5);
  });
});

it('loads the theme config', () => {
  expect(css).toContain('@config "../tailwind.config.ts";');
});
