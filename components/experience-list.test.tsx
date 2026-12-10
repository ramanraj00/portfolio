/** @vitest-environment jsdom */

import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { experience } from '~/lib/personal'

import { ExperienceList } from './experience-list'

vi.mock('next/image', () => ({
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img {...props} />
  ),
}))

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe('ExperienceList', () => {
  it('renders company logo, link, role, period, location, and toggles full work highlights', () => {
    const { container } = render(<ExperienceList items={experience} />)

    const logo = container.querySelector<HTMLImageElement>('.experience-logo')
    expect(logo?.getAttribute('src')).toBe('/images/experience/compunnel.jpg')

    const companyLink = screen.getByRole('link', { name: /Compunnel Inc\./ })
    expect(companyLink.getAttribute('href')).toBe(
      'https://www.linkedin.com/company/compunnel-software-group/',
    )
    expect(companyLink.getAttribute('target')).toBe('_blank')
    expect(companyLink.querySelector('.external-mark')).not.toBeNull()

    expect(screen.getByText('Full Stack Developer Intern')).toBeTruthy()
    expect(screen.getByText('November 2026 – Present')).toBeTruthy()
    expect(screen.getByText('Noida-142 · Onsite')).toBeTruthy()
    expect(container.querySelector('.experience-item')).not.toBeNull()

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
    expect(container.querySelector('.scroll-area-y')).toBeNull()
    expect(screen.getByText(/Contributing to the development of ProcurOne/)).toBeTruthy()
    expect(screen.getByText(/Collaborating with the development team/)).toBeTruthy()

    fireEvent.click(
      screen.getByRole('button', { name: /Hide work details for Compunnel Inc\./ }),
    )

    expect(panel.getAttribute('data-open')).toBe('false')
    expect(panel.hasAttribute('inert')).toBe(true)
  })
})
