'use client'

import Image from 'next/image'
import { useId, useState } from 'react'

import { ExternalLabel } from '~/components/external-mark'
import type { Experience } from '~/lib/personal'

/**
 * Interactive experience rows matching the homepage hairline register.
 * Each role shows a square company mark, role, timeline/location, and a compact
 * chevron toggle on the right that smoothly reveals all work highlights above
 * the closing hairline divider.
 */
export function ExperienceList({ items }: { items: Experience[] }) {
  const baseId = useId()
  const [openIndices, setOpenIndices] = useState<Set<number>>(() => new Set())

  const toggleIndex = (index: number) => {
    setOpenIndices((prev) => {
      const next = new Set(prev)
      if (next.has(index)) {
        next.delete(index)
      } else {
        next.add(index)
      }
      return next
    })
  }

  return (
    <ul className="mt-4 flex flex-col">
      {items.map((job, i) => {
        const hasHighlights = Boolean(job.highlights && job.highlights.length > 0)
        const isOpen = hasHighlights && openIndices.has(i)
        const panelId = `${baseId}-panel-${i}`
        const triggerId = `${baseId}-trigger-${i}`

        return (
          <li
            key={`${job.company}-${job.role}-${job.period}`}
            className="enter-swing experience-item hairline-top"
            style={{ '--enter-delay': `${150 + i * 40}ms` } as React.CSSProperties}
          >
            <div
              className="experience-row text-sm"
              data-has-logo={job.logo ? 'true' : undefined}
            >
              {job.logo && (
                <span className="experience-logo-frame" aria-hidden="true">
                  <Image
                    src={job.logo}
                    alt=""
                    width={40}
                    height={40}
                    className="experience-logo"
                  />
                </span>
              )}

              <div className="experience-details">
                {job.url ? (
                  <a
                    href={job.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="experience-company font-medium text-foreground transition-colors duration-150 ease-[ease] hover:text-foreground"
                  >
                    <ExternalLabel>{job.company}</ExternalLabel>
                  </a>
                ) : (
                  <span className="experience-company font-medium text-foreground">
                    {job.company}
                  </span>
                )}
                <span className="experience-role text-muted-foreground">
                  {job.role}
                </span>
              </div>

              <div className="experience-time">
                <span className="experience-date text-muted-foreground tabular-nums">
                  {job.period}
                </span>
                {job.location && (
                  <span className="experience-location text-muted-foreground">
                    {job.location}
                  </span>
                )}
              </div>

              {hasHighlights && (
                <button
                  id={triggerId}
                  type="button"
                  className="experience-toggle"
                  data-open={isOpen ? 'true' : undefined}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  aria-label={
                    isOpen
                      ? `Hide work details for ${job.company}`
                      : `Show work details for ${job.company}`
                  }
                  title={isOpen ? 'Hide work details' : 'Show work details'}
                  onClick={() => toggleIndex(i)}
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    aria-hidden="true"
                    className="experience-chevron"
                  >
                    <path
                      d="M2.75 4.5 6 7.75 9.25 4.5"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              )}
            </div>

            {hasHighlights && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                className="experience-panel"
                data-open={isOpen ? 'true' : 'false'}
                aria-hidden={!isOpen}
                inert={!isOpen ? true : undefined}
              >
                <div className="experience-panel-inner">
                  <div className="experience-work-shell">
                    <ul className="experience-highlights">
                      {job.highlights!.map((highlight, idx) => (
                        <li key={idx} className="experience-highlight">
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
