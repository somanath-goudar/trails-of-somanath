import { useState, useEffect } from 'react'

const Logo = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 120" className="h-12 w-auto">
    <rect x="6" y="6" width="100" height="108" rx="22" fill="#1E3A5F"/>
    <circle cx="56" cy="34" r="12" fill="#F5C518"/>
    <line x1="56" y1="17" x2="56" y2="13" stroke="#F5C518" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="56" y1="51" x2="56" y2="55" stroke="#F5C518" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="39" y1="34" x2="35" y2="34" stroke="#F5C518" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="73" y1="34" x2="77" y2="34" stroke="#F5C518" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="43" y1="20" x2="40" y2="17" stroke="#F5C518" strokeWidth="2" strokeLinecap="round"/>
    <line x1="69" y1="20" x2="72" y2="17" stroke="#F5C518" strokeWidth="2" strokeLinecap="round"/>
    <path d="M34 72 Q56 52 78 72 Q68 88 56 90 Q44 88 34 72Z" fill="#F5C518" opacity="0.15" stroke="#F5C518" strokeWidth="1.5"/>
    <path d="M40 72 Q56 58 72 72" fill="none" stroke="#F5C518" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="56" cy="78" r="5" fill="#F5C518"/>
    <path d="M51 97 Q56 93 61 97" fill="none" stroke="#F5C518" strokeWidth="2" strokeLinecap="round"/>
    <text x="118" y="52" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="26" fill="#1E3A5F" letterSpacing="1">TRAILS OF</text>
    <text x="118" y="82" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="26" fill="#1E3A5F" letterSpacing="1">SOMANATH</text>
    <text x="118" y="102" fontFamily="Open Sans, sans-serif" fontWeight="400" fontSize="13" fill="#6B7280" letterSpacing="2">ONE RIDER ENDLESS TRAILS</text>
  </svg>
)

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (href) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md shadow-md' : 'bg-white/80 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <button onClick={() => handleNav('#hero')} className="flex items-center">
            <Logo />
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="text-sm font-semibold text-gray-700 hover:text-[#1E3A5F] transition-colors duration-200"
                style={{ fontFamily: 'Open Sans, sans-serif' }}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNav('#contact')}
              className="px-5 py-2 rounded-full text-sm font-bold text-[#0F1E2E] transition-all duration-200 hover:opacity-90 hover:shadow-md"
              style={{ backgroundColor: '#F5C518', fontFamily: 'Montserrat, sans-serif' }}
            >
              Ride With Me
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-0.5 bg-[#1E3A5F] transition-all duration-300 ${open ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-[#1E3A5F] transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-[#1E3A5F] transition-all duration-300 ${open ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } bg-white/95 backdrop-blur-md border-t border-gray-100`}
      >
        <div className="px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className="text-left text-sm font-semibold text-gray-700 hover:text-[#1E3A5F] py-1"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNav('#contact')}
            className="mt-2 px-5 py-2.5 rounded-full text-sm font-bold text-[#0F1E2E] text-center"
            style={{ backgroundColor: '#F5C518' }}
          >
            Ride With Me
          </button>
        </div>
      </div>
    </nav>
  )
}
