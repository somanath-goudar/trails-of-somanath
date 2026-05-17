import { useEffect, useState } from 'react'

export default function Hero() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: `url(https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=85&fit=crop&auto=format)`,
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/75" />

      {/* Content */}
      <div
        className={`relative z-10 text-center px-4 max-w-5xl mx-auto transition-all duration-1000 ${
          loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <span
          className="inline-block mb-4 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase"
          style={{ backgroundColor: '#F5C518', color: '#0F1E2E' }}
        >
          South India Explorer
        </span>
        <h1
          className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6"
          style={{ fontFamily: 'Montserrat, sans-serif', textShadow: '0 2px 20px rgba(0,0,0,0.4)' }}
        >
          One Rider
          <br />
          <span style={{ color: '#F5C518' }}>Endless Trails</span>
        </h1>
        <p
          className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ fontFamily: 'Open Sans, sans-serif' }}
        >
          Exploring the raw beauty of South India on a Royal Enfield Himalayan 450 —
          sharing every twist, every peak, and every story along the way.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 rounded-full font-bold text-base transition-all duration-200 hover:opacity-90 hover:shadow-xl hover:-translate-y-0.5"
            style={{ backgroundColor: '#F5C518', color: '#0F1E2E', fontFamily: 'Montserrat, sans-serif' }}
          >
            Explore the Journey
          </button>
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 rounded-full font-bold text-base border-2 border-white text-white transition-all duration-200 hover:bg-white hover:text-[#1E3A5F] hover:-translate-y-0.5"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Ride With Me
          </button>
        </div>
      </div>

      {/* Scroll chevron */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
    </section>
  )
}
