import { useState } from 'react'
import { MapPin, Phone, Mail } from 'lucide-react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span
            className="inline-block text-xs font-bold uppercase tracking-widest mb-3 px-3 py-1 rounded-full"
            style={{ color: '#1E3A5F', backgroundColor: 'rgba(30,58,95,0.1)' }}
          >
            Get In Touch
          </span>
          <h2
            className="text-4xl md:text-5xl font-extrabold"
            style={{ color: '#0F1E2E', fontFamily: 'Montserrat, sans-serif' }}
          >
            Let's Hit the Road Together
          </h2>
          <p className="mt-4 text-gray-500 max-w-lg mx-auto" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            Whether you want to collaborate, feature your brand, or just talk riding —
            drop a message and I'll get back to you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Info */}
          <div className="space-y-8">
            <div>
              <h3
                className="text-xl font-bold mb-6"
                style={{ color: '#0F1E2E', fontFamily: 'Montserrat, sans-serif' }}
              >
                Contact Details
              </h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: 'rgba(30,58,95,0.1)' }}
                  >
                    <MapPin size={18} color="#1E3A5F" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm" style={{ fontFamily: 'Montserrat, sans-serif' }}>Address</p>
                    <p className="text-gray-500 text-sm mt-0.5" style={{ fontFamily: 'Open Sans, sans-serif' }}>Shashank Florento, South India</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: 'rgba(30,58,95,0.1)' }}
                  >
                    <Phone size={18} color="#1E3A5F" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm" style={{ fontFamily: 'Montserrat, sans-serif' }}>Phone</p>
                    <a
                      href="tel:+919380325417"
                      className="text-gray-500 text-sm mt-0.5 hover:text-[#1E3A5F] transition-colors"
                      style={{ fontFamily: 'Open Sans, sans-serif' }}
                    >
                      +91 93803 25417
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: 'rgba(30,58,95,0.1)' }}
                  >
                    <Mail size={18} color="#1E3A5F" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm" style={{ fontFamily: 'Montserrat, sans-serif' }}>Email</p>
                    <a
                      href="mailto:somugowda8050@gmail.com"
                      className="text-gray-500 text-sm mt-0.5 hover:text-[#1E3A5F] transition-colors"
                      style={{ fontFamily: 'Open Sans, sans-serif' }}
                    >
                      somugowda8050@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Instagram CTA */}
            <div
              className="rounded-2xl p-6"
              style={{ backgroundColor: 'rgba(30,58,95,0.05)', border: '1px solid rgba(30,58,95,0.1)' }}
            >
              <p className="font-bold text-sm mb-2" style={{ color: '#0F1E2E', fontFamily: 'Montserrat, sans-serif' }}>
                Follow the Journey
              </p>
              <p className="text-xs text-gray-500 mb-4" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                Daily riding stories, route drops, and behind-the-scenes on Instagram.
              </p>
              <a
                href="https://www.instagram.com/trailsofsomanath/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-white transition-all duration-200 hover:opacity-90 hover:shadow-md"
                style={{ backgroundColor: '#1E3A5F', fontFamily: 'Montserrat, sans-serif' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                @trailsofsomanath
              </a>
            </div>
          </div>

          {/* Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Arjun Kumar"
                  className="rounded-lg border border-gray-200 p-3 w-full text-sm focus:outline-none focus:border-[#1E3A5F] focus:ring-2 focus:ring-[#1E3A5F]/20 transition-all"
                  style={{ fontFamily: 'Open Sans, sans-serif' }}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="rounded-lg border border-gray-200 p-3 w-full text-sm focus:outline-none focus:border-[#1E3A5F] focus:ring-2 focus:ring-[#1E3A5F]/20 transition-all"
                  style={{ fontFamily: 'Open Sans, sans-serif' }}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your collaboration idea or just say hi!"
                  className="rounded-lg border border-gray-200 p-3 w-full text-sm focus:outline-none focus:border-[#1E3A5F] focus:ring-2 focus:ring-[#1E3A5F]/20 transition-all resize-none"
                  style={{ fontFamily: 'Open Sans, sans-serif' }}
                />
              </div>

              {sent && (
                <div
                  className="rounded-lg p-4 text-sm font-semibold text-center"
                  style={{ backgroundColor: 'rgba(245,197,24,0.15)', color: '#1E3A5F', border: '1px solid rgba(245,197,24,0.4)' }}
                >
                  Message sent! I'll get back to you on the road 🏍️
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 rounded-full font-bold text-sm transition-all duration-200 hover:opacity-90 hover:shadow-lg hover:-translate-y-0.5"
                style={{ backgroundColor: '#1E3A5F', color: '#fff', fontFamily: 'Montserrat, sans-serif' }}
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
