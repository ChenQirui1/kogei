import React from 'react'

import { ExploreRegion } from './components/ExploreRegion'
import { FeaturedImage } from './components/FeaturedImage'
import { Hero } from './components/Hero'
import { LatestHauls } from './components/LatestHauls'
import { SiteHeader } from './components/SiteHeader'
import type { Haul } from './components/HaulCard'

const HERO_TEXT = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam tincidunt est nunc, at
scelerisque elit eleifend a. Nulla luctus nisl vel augue feugiat tempor. Phasellus eu
fringilla sapien, nec fringilla velit. Vivamus blandit sapien et nulla condimentum
malesuada. Vestibulum vehicula, risus vitae consequat gravida, lorem augue mattis mi,
vitae pretium.`

const CARD_TEXT = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam tincidunt est nunc, at
scelerisque elit eleifend a. Nulla luctus nisl vel augue feugiat tempor. Phasellus eu
fringilla sapien, nec fringilla velit.`

// Placeholder data — swap for a Payload collection when one exists.
const hauls: Haul[] = [
  {
    id: 1,
    title: 'Tea Caddy',
    location: 'Tokyo',
    description: CARD_TEXT,
    image: 'https://picsum.photos/seed/kogei-natsume/400/400',
  },
  {
    id: 2,
    title: 'Tea Caddy',
    location: 'Tokyo',
    description: CARD_TEXT,
    image: 'https://picsum.photos/seed/kogei-cloisonne/400/400',
  },
  {
    id: 3,
    title: 'Lacquer Box',
    location: 'Kyoto',
    description: CARD_TEXT,
    image: 'https://picsum.photos/seed/kogei-maki-e/400/400',
  },
  {
    id: 4,
    title: 'Sake Cup',
    location: 'Kanazawa',
    description: CARD_TEXT,
    image: 'https://picsum.photos/seed/kogei-guinomi/400/400',
  },
]

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <div className="mx-auto max-w-6xl px-6">
        <Hero eyebrow="A Kogei Collection Blog" title="Wee Teck's Kogei" />

        <FeaturedImage
          src="https://picsum.photos/seed/kogei-feature/1200/520?grayscale"
          alt="Featured Kogei piece"
        >
          {HERO_TEXT}
        </FeaturedImage>

        <LatestHauls hauls={hauls} />

        <ExploreRegion />
      </div>
    </>
  )
}
