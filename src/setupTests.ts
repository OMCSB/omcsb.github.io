import '@testing-library/jest-dom'
import { beforeEach, vi } from 'vitest'

// jsdom lacks these browser APIs, which the animation and theme code rely on.
beforeEach(() => {
  vi.stubGlobal('IntersectionObserver', class {
    observe() {}
    unobserve() {}
    disconnect() {}
  })
  vi.stubGlobal('matchMedia', () => ({
    matches: false,
    addEventListener() {},
    removeEventListener() {},
  }))
})
