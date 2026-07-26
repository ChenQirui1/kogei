import React from 'react'

export function FeaturedImage({
  src,
  alt,
  children,
}: {
  src: string
  alt: string
  children?: React.ReactNode
}) {
  return (
    <section className="relative overflow-hidden">
      <img src={src} alt={alt} className="h-[460px] w-full object-cover" />
      {children ? (
        <div className="absolute inset-0 flex items-center">
          <p className="max-w-2xl px-10 text-lg leading-relaxed text-white/90">{children}</p>
        </div>
      ) : null}
    </section>
  )
}
