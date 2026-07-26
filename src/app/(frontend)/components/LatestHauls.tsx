'use client'

import React from 'react'
import { ScrollArea } from '@base-ui/react/scroll-area'

import { HaulCard, type Haul } from './HaulCard'

const SCROLL_STEP = 480

export function LatestHauls({ hauls }: { hauls: Haul[] }) {
  const viewportRef = React.useRef<HTMLDivElement>(null)

  const scroll = (direction: 1 | -1) => {
    viewportRef.current?.scrollBy({ left: direction * SCROLL_STEP, behavior: 'smooth' })
  }

  return (
    <section className="py-16">
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-3xl text-neutral-900">Latest hauls</h2>

        <div className="flex items-center gap-2">
          <ArrowButton label="Scroll left" onClick={() => scroll(-1)}>
            ←
          </ArrowButton>
          <ArrowButton label="Scroll right" onClick={() => scroll(1)}>
            →
          </ArrowButton>
        </div>
      </div>

      <ScrollArea.Root className="mt-10">
        <ScrollArea.Viewport ref={viewportRef} className="overscroll-x-contain">
          <ScrollArea.Content className="flex gap-12 pb-4">
            {hauls.map((haul) => (
              <div key={haul.id} className="w-[440px] flex-none">
                <HaulCard haul={haul} />
              </div>
            ))}
          </ScrollArea.Content>
        </ScrollArea.Viewport>

        <ScrollArea.Scrollbar
          orientation="horizontal"
          className="flex h-1.5 touch-none select-none rounded-full bg-neutral-100"
        >
          <ScrollArea.Thumb className="rounded-full bg-neutral-300" />
        </ScrollArea.Scrollbar>
      </ScrollArea.Root>
    </section>
  )
}

function ArrowButton({
  label,
  onClick,
  children,
}: {
  label: string
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-300 text-neutral-700 transition-colors hover:bg-neutral-100"
    >
      {children}
    </button>
  )
}
