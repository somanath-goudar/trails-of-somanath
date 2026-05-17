const services = [
  {
    title: 'Ride Planning & Route Guides',
    description:
      'Detailed, GPS-backed route guides for South India\'s most epic motorcycle trails — from Coorg\'s coffee valleys to the Nilgiri hairpins.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=85&fit=crop&auto=format',
  },
  {
    title: 'YouTube Travel Vlogs',
    description:
      'Cinematic, first-person ride vlogs capturing the soul of South India — culture, cuisine, landscapes, and the community you meet on the road.',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&q=85&fit=crop&auto=format',
  },
  {
    title: 'Brand Collaborations',
    description:
      'Authentic partnerships with riding gear, travel, and lifestyle brands — reaching an engaged audience of passionate motorcyclists and adventure lovers.',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&q=85&fit=crop&auto=format',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span
            className="inline-block text-xs font-bold uppercase tracking-widest mb-3 px-3 py-1 rounded-full"
            style={{ color: '#1E3A5F', backgroundColor: 'rgba(30,58,95,0.1)' }}
          >
            What I Do
          </span>
          <h2
            className="text-4xl md:text-5xl font-extrabold"
            style={{ color: '#0F1E2E', fontFamily: 'Montserrat, sans-serif' }}
          >
            Trails. Content. Community.
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            Everything I create is built around one thing — the love of riding and sharing that
            passion with fellow adventurers.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s) => (
            <div
              key={s.title}
              className="rounded-2xl overflow-hidden shadow-md hover:-translate-y-1 hover:shadow-xl transition-all duration-300 bg-white"
              style={{ boxShadow: '0 4px 8px rgba(0,0,0,0.12), 0 2px 4px rgba(0,0,0,0.08)' }}
            >
              <img
                src={s.image}
                alt={s.title}
                className="h-48 w-full object-cover"
              />
              <div className="p-6">
                <h3
                  className="text-lg font-bold mb-2"
                  style={{ color: '#0F1E2E', fontFamily: 'Montserrat, sans-serif' }}
                >
                  {s.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                  {s.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
