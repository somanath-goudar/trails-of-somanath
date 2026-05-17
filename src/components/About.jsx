const checkmarks = [
  'Solo expeditions across Karnataka, Kerala, Tamil Nadu & Andhra',
  'Royal Enfield Himalayan 450 — built for every terrain',
  'YouTube & Instagram content creator with an authentic riding perspective',
  'Documenting hidden gems, offbeat routes & local culture',
]

export default function About() {
  return (
    <section id="about" className="py-24" style={{ backgroundColor: '#F8F9FA' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=85&fit=crop&auto=format"
              alt="Somanath on his Himalayan 450"
              className="rounded-2xl shadow-xl w-full h-full object-cover"
              style={{ maxHeight: '520px' }}
            />
            <div
              className="absolute -bottom-4 -right-4 rounded-2xl px-6 py-4 shadow-xl hidden md:block"
              style={{ backgroundColor: '#F5C518' }}
            >
              <p className="text-2xl font-extrabold text-[#0F1E2E]" style={{ fontFamily: 'Montserrat, sans-serif' }}>3+ Years</p>
              <p className="text-sm font-semibold text-[#1E3A5F]">of riding & content</p>
            </div>
          </div>

          {/* Text */}
          <div>
            <span
              className="inline-block text-xs font-bold uppercase tracking-widest mb-3 px-3 py-1 rounded-full"
              style={{ color: '#1E3A5F', backgroundColor: 'rgba(30,58,95,0.1)' }}
            >
              About the Rider
            </span>
            <h2
              className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight"
              style={{ color: '#0F1E2E', fontFamily: 'Montserrat, sans-serif' }}
            >
              Riding Every Road
              <br />
              <span style={{ color: '#1E3A5F' }}>South India Has to Offer</span>
            </h2>
            <p className="text-gray-600 text-base leading-relaxed mb-4" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Hey, I'm Somanath — a passionate solo rider and content creator based in South India.
              I live for the open road, the smell of rain on asphalt, and the thrill of discovering a
              trail nobody's talked about yet.
            </p>
            <p className="text-gray-600 text-base leading-relaxed mb-6" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              My trusty Royal Enfield Himalayan 450 takes me across mountain passes, coastal highways,
              forest tracks, and everything in between. I bring all of it to life on YouTube and
              Instagram — raw, unfiltered, and real.
            </p>

            <ul className="space-y-3 mb-8">
              {checkmarks.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5"
                    style={{ backgroundColor: '#F5C518' }}
                  >
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4L3.5 6.5L9 1" stroke="#0F1E2E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                  <span className="text-sm text-gray-700" style={{ fontFamily: 'Open Sans, sans-serif' }}>{item}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3.5 rounded-full font-bold text-sm transition-all duration-200 hover:opacity-90 hover:shadow-lg hover:-translate-y-0.5"
              style={{ backgroundColor: '#1E3A5F', color: '#fff', fontFamily: 'Montserrat, sans-serif' }}
            >
              Connect With Me
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
