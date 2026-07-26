import React from 'react'

export function Hero({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <section className="pt-14 pb-10 text-center">
      <p className="text-sm text-neutral-800">{eyebrow}</p>
      <h1 className="mt-4 font-serif text-5xl font-bold tracking-tight text-neutral-900">{title}</h1>
    </section>
  )
}
