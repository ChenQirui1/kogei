'use client'

import { NavigationMenu } from '@base-ui/react/navigation-menu'

const links = [
  { label: 'Home', href: '/' },
  { label: 'Explore', href: '/explore' },
  { label: 'About', href: '/about' },
]

export function SiteHeader() {
  return (
    <header className="border-b border-neutral-200">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <a href="/" className="font-serif text-xl tracking-tight text-neutral-900">
          Wee Teck&apos;s Kogei
        </a>

        <NavigationMenu.Root>
          <NavigationMenu.List className="flex items-center gap-8">
            {links.map((link) => (
              <NavigationMenu.Item key={link.href}>
                <NavigationMenu.Link
                  render={<a href={link.href} />}
                  className="font-serif text-lg text-neutral-800 transition-opacity hover:opacity-60"
                >
                  {link.label}
                </NavigationMenu.Link>
              </NavigationMenu.Item>
            ))}
          </NavigationMenu.List>
        </NavigationMenu.Root>
      </div>
    </header>
  )
}
