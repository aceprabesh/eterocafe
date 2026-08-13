'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function HomePage() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-brand-cream via-brand-cream to-brand-warm/20 p-8 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-brand-accent/5 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-brand-warm/10 blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-2xl text-center">
        {/* Logo/Icon */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-brand-primary shadow-2xl">
              <svg className="h-12 w-12 text-brand-warm" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8h1a4 4 0 110 8h-1M3 8h14v9a4 4 0 01-4 4H7a4 4 0 01-4-4V8zM6 1v3M10 1v3M14 1v3" />
              </svg>
            </div>
            <div className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-brand-accent text-white shadow-lg">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Title */}
        <h1 className="mb-6 font-display text-5xl font-bold tracking-tight text-brand-primary md:text-6xl">
          Eterosoft
          <span className="block text-brand-accent">Coffee Break</span>
        </h1>

        {/* Description */}
        <p className="mb-12 text-lg leading-relaxed text-brand-secondary/70">
          Step away from your desk and relax in our digital lounge.
          <br className="hidden md:block" />
          Brew a coffee, listen to music, and enjoy a peaceful moment.
        </p>

        {/* Enter button */}
        <Link
          href="/coffee-break"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className={`
            inline-flex items-center gap-3 rounded-full px-8 py-4 text-lg font-medium
            bg-brand-primary text-brand-cream shadow-lg
            transition-all duration-300 ease-out
            hover:bg-brand-secondary hover:scale-105 active:scale-95
            ${isHovered ? 'shadow-xl' : 'shadow-lg'}
          `}
        >
          <svg
            className={`h-6 w-6 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Enter Coffee Break
        </Link>

        {/* Features hint */}
        <div className="mt-16 grid grid-cols-3 gap-4 text-center text-sm text-brand-secondary/50">
          <div className="flex flex-col items-center gap-2">
            <span className="text-2xl">☕</span>
            <span>Fresh Coffee</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="text-2xl">🎵</span>
            <span>Music</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="text-2xl">🛋️</span>
            <span>Relax</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-8 text-sm text-brand-secondary/40">
        © 2026 Eterosoft Technologies
      </footer>
    </main>
  )
}
