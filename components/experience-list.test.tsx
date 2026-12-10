/** @vitest-environment jsdom */

import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { experience } from '~/lib/personal'

import { ExperienceList } from './experience-list'

class ResizeObserverStub {
  observe() {}
  disconnect() {}
}

beforeEach(() => {
  vi.stubGlobal('ResizeObserver', ResizeObserverStub)
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('ExperienceList', () => {
  it('renders company, role, period, and toggles work highlights smoothly', () => {
    const { container } = render(<ExperienceList items={experience} />)

    expect(screen.getByText('Compunnel Inc.')).toBeTruthy()
    expect(screen.getByText('Full Stack Developer Intern')).toBeTruthy()
    expect(screen.getByText('November 2026 – Present')).toBeTruthy()

    const toggle = screen.getByRole('button', {
      name: /Show work details for Compunnel Inc\./,
    })
    const panel = container.querySelector<HTMLElement>('.experience-panel')!

    expect(toggle.getAttribute('aria-expanded')).toBe('false')
    expect(panel.getAttribute('data-open')).toBe('false')
    expect(panel.hasAttribute('inert')).toBe(true)

    fireEvent.click(toggle)

    expect(toggle.getAttribute('aria-expanded')).toBe('true')
    expect(panel.getAttribute('data-open')).toBe('true')
    expect(panel.hasAttribute('inert')).toBe(false)
    expect(container.querySelector('.scroll-area-y')).not.toBeNull()
    expect(screen.getByText(/Contributing to the development of ProcurOne/)).toBeTruthy()
    expect(screen.getByText(/Collaborating with the development team/)).toBeTruthy()

    fireEvent.click(
      screen.getByRole('button', { name: /Hide work details for Compunnel Inc\./ }),
    )

    expect(panel.getAttribute('data-open')).toBe('false')
    expect(panel.hasAttribute('inert')).toBe(true)
  })
})
