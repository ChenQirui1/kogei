'use client'

import Image from 'next/image'
import React from 'react'
import Japan from '@svg-maps/japan'

type Region = {
  id: string
  name: string
  tagline: string
  blurb: string
  pottery: string
  prefectures: string[]
}

const LONG_BLURB = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam tincidunt est nunc, at
scelerisque elit eleifend a. Nulla luctus nisl vel augue feugiat tempor. Phasellus eu fringilla
sapien, nec fringilla velit.`

// Japan's regions, each mapped to its constituent prefecture ids (from @svg-maps/japan).
const REGIONS: Region[] = [
  {
    id: 'hokkaido',
    name: 'Hokkaido',
    tagline: 'Wild north of snow and hot springs',
    blurb: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    pottery: 'Clay Vase',
    prefectures: ['hokkaido'],
  },
  {
    id: 'tohoku',
    name: 'Tohoku',
    tagline: 'Rugged coasts and quiet mountains',
    blurb: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    pottery: 'Ash Glaze Bowl',
    prefectures: ['aomori', 'iwate', 'miyagi', 'akita', 'yamagata', 'fukushima'],
  },
  {
    id: 'kanto',
    name: 'Kanto',
    tagline: 'Tokyo and a wealth of nearby destinations',
    blurb: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    pottery: 'Tea Bowl',
    prefectures: ['ibaraki', 'tochigi', 'gunma', 'saitama', 'chiba', 'tokyo', 'kanagawa'],
  },
  {
    id: 'chubu',
    name: 'Chubu',
    tagline: 'Alpine peaks and the road to Kyoto',
    blurb: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    pottery: 'Stoneware Plate',
    prefectures: [
      'niigata',
      'toyama',
      'ishikawa',
      'fukui',
      'yamanashi',
      'nagano',
      'gifu',
      'shizuoka',
      'aichi',
    ],
  },
  {
    id: 'kansai',
    name: 'Kansai',
    tagline: 'Kyoto, Osaka and ancient capitals',
    blurb: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    pottery: 'Matcha Chawan',
    prefectures: ['mie', 'shiga', 'kyoto', 'osaka', 'hyogo', 'nara', 'wakayama'],
  },
  {
    id: 'chugoku',
    name: 'Chugoku',
    tagline: 'Inland sea islands and shrines',
    blurb: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    pottery: 'Stoneware Jar',
    prefectures: ['tottori', 'shimane', 'okayama', 'hiroshima', 'yamaguchi'],
  },
  {
    id: 'shikoku',
    name: 'Shikoku',
    tagline: 'Pilgrim trails and river valleys',
    blurb: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    pottery: 'Porcelain Cup',
    prefectures: ['tokushima', 'kagawa', 'ehime', 'kochi'],
  },
  {
    id: 'kyushu',
    name: 'Kyushu',
    tagline: 'Volcanoes, onsen and warm seas',
    blurb: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    pottery: 'Celadon Vessel',
    prefectures: ['fukuoka', 'saga', 'nagasaki', 'kumamoto', 'oita', 'miyazaki', 'kagoshima'],
  },
  {
    id: 'okinawa',
    name: 'Okinawa',
    tagline: 'Subtropical islands and coral reefs',
    blurb: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    pottery: 'Coral Glaze Bowl',
    prefectures: ['okinawa'],
  },
]

const PREF_TO_REGION: Record<string, string> = Object.fromEntries(
  REGIONS.flatMap((region) => region.prefectures.map((pref) => [pref, region.id])),
)

function potteryImage(regionName: string, potteryName: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 320" fill="none"><rect width="480" height="320" fill="#f5efe6"/><rect x="0" y="224" width="480" height="96" fill="#e2d0bb"/><ellipse cx="240" cy="229" rx="118" ry="18" fill="#c87b5f" opacity="0.28"/><path d="M216 78c0 17 16 28 24 39 10 14 7 31 3 44-8 27-20 44-20 69 0 18 6 33 15 46h84c9-13 15-28 15-46 0-25-12-42-20-69-4-13-7-30 3-44 8-11 24-22 24-39 0-11-9-20-20-20h-88c-11 0-20 9-20 20Z" fill="#b85e43"/><path d="M235 50c0 8 7 14 15 14h50c8 0 15-6 15-14v-6h-80v6Z" fill="#8f4633"/><path d="M206 116c15 10 38 15 69 15 30 0 53-5 69-15" stroke="#e7b399" stroke-width="8" stroke-linecap="round" opacity="0.7"/><path d="M214 176c14 8 36 13 62 13 25 0 47-5 68-13" stroke="#e7b399" stroke-width="8" stroke-linecap="round" opacity="0.55"/><text x="30" y="42" fill="#7d4a3a" font-size="18" font-family="Georgia, serif" letter-spacing="3">FEATURED POTTERY</text><text x="30" y="278" fill="#6c6158" font-size="22" font-family="Georgia, serif">${regionName}</text><text x="30" y="302" fill="#9a6a56" font-size="15" font-family="Georgia, serif">${potteryName}</text></svg>`
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

// Okinawa has 17 island subpaths; keep only the main island (first subpath).
function mainIslandPath(path: string): string {
  const idx = path.indexOf(' m ')
  return idx === -1 ? path : path.slice(0, idx)
}

const OKINAWA_TRANSFORM = 'translate(-50 -1750) scale(4.5)'

export function ExploreRegion() {
  const [selectedId, setSelectedId] = React.useState('kanto')
  const [hoveredId, setHoveredId] = React.useState<string | null>(null)

  const selectedIndex = REGIONS.findIndex((r) => r.id === selectedId)
  const region = REGIONS[selectedIndex]

  const cycle = (direction: 1 | -1) => {
    const next = (selectedIndex + direction + REGIONS.length) % REGIONS.length
    setSelectedId(REGIONS[next].id)
  }

  return (
    <section className="py-16">
      <h2 className="font-serif text-3xl text-neutral-900">Explore region</h2>
      <p className="mt-2 font-serif text-sm italic text-neutral-500">
        ( Select the region on the map )
      </p>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_240px]">
        {/* Map + floating selector card */}
        <div className="relative">
          <svg
            viewBox={Japan.viewBox}
            role="img"
            aria-label="Map of Japan by region"
            className="h-auto w-full max-w-3xl"
          >
            {(Japan.locations as { id: string; name: string; path: string }[]).map((loc) => {
              const regionId = PREF_TO_REGION[loc.id]
              const isSelected = regionId === selectedId
              const isHovered = regionId === hoveredId
              const fill = isSelected ? '#d65a5a' : isHovered ? '#9cc486' : '#bcd9a8'
              return (
                <path
                  key={loc.id}
                  d={loc.id === 'okinawa' ? mainIslandPath(loc.path) : loc.path}
                  fill={fill}
                  stroke="#ffffff"
                  strokeWidth={0.6}
                  transform={loc.id === 'okinawa' ? OKINAWA_TRANSFORM : undefined}
                  className="cursor-pointer transition-colors"
                  onClick={() => regionId && setSelectedId(regionId)}
                  onMouseEnter={() => setHoveredId(regionId ?? null)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <title>{REGIONS.find((r) => r.id === regionId)?.name}</title>
                </path>
              )
            })}
          </svg>

          <div className="absolute left-2 top-6 z-10 w-72 overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-black/5">
            <article className="flex flex-col">
            <div className="relative">
              <Image
                src={potteryImage(region.name, region.pottery)}
                alt={`${region.pottery} from ${region.name}`}
                width={480}
                height={320}
                className="h-40 w-full object-cover"
              />
              <CycleButton label="Previous region" onClick={() => cycle(-1)} className="-left-3">
                ‹
              </CycleButton>
              <CycleButton label="Next region" onClick={() => cycle(1)} className="-right-3">
                ›
              </CycleButton>
            </div>

            <div className="flex flex-col px-5 py-4">
              <h3 className="text-xl font-bold text-neutral-900">{region.pottery}</h3>
              <p className="mt-1 text-sm font-bold text-neutral-700">{region.name}</p>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600">{region.blurb}</p>
            </div>
            </article>
          </div>
        </div>

        {/* Detail panel */}
        <div className="flex flex-col">
          <h3 className="font-serif text-2xl text-neutral-900">{region.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-500">{region.blurb}</p>
          <p className="mt-auto pt-10 text-sm leading-relaxed text-neutral-600">{LONG_BLURB}</p>
        </div>
      </div>
    </section>
  )
}

function CycleButton({
  label,
  onClick,
  className,
  children,
}: {
  label: string
  onClick: () => void
  className?: string
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`absolute bottom-3 flex h-7 w-7 items-center justify-center rounded-full bg-white text-rose-500 shadow-md transition-transform hover:scale-110 ${className ?? ''}`}
    >
      {children}
    </button>
  )
}
