import React from 'react'

export type Haul = {
  id: number | string
  title: string
  location: string
  description: string
  image: string
}

const MAX_WORDS = 8

function truncateWords(text: string, maxWords: number) {
  const words = text.trim().split(/\s+/)
  if (words.length <= maxWords) return text
  return `${words.slice(0, maxWords).join(' ')}…`
}

export function HaulCard({ haul }: { haul: Haul }) {
  return (
    <article className="flex gap-6">
      <img src={haul.image} alt={haul.title} className="h-48 w-48 flex-none object-cover" />
      <div className="flex flex-col">
        <h3 className="text-xl font-bold text-neutral-900">{haul.title}</h3>
        <p className="mt-1 text-sm font-bold text-neutral-700">{haul.location}</p>
        <p className="mt-auto text-sm leading-relaxed text-neutral-600">
          {truncateWords(haul.description, MAX_WORDS)}
        </p>
      </div>
    </article>
  )
}
