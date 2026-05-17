const testimonials = [
  {
    quote:
      'Somanath\'s route guide for the Chikmagalur loop saved my trip. Every petrol stop, every viewpoint — perfectly accurate. Rode it last month and it was the best weekend of my life.',
    name: 'Arjun Hegde',
    role: 'Weekend Rider, Bengaluru',
    initials: 'AH',
    gradient: 'from-blue-500 to-indigo-600',
  },
  {
    quote:
      'His vlogs are what got me into long-distance riding. The Ooty-to-Munnar series is a masterpiece. You can actually feel the cold mountain air through the screen.',
    name: 'Priya Nair',
    role: 'Adventure Travel Enthusiast, Kochi',
    initials: 'PN',
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    quote:
      'We partnered with Trails of Somanath for our riding gear campaign and the response was incredible. His audience is genuine, passionate, and highly engaged. Would collaborate again in a heartbeat.',
    name: 'Rohit Shetty',
    role: 'Marketing Head, RideGear India',
    initials: 'RS',
    gradient: 'from-amber-500 to-orange-500',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24" style={{ backgroundColor: '#F8F9FA' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span
            className="inline-block text-xs font-bold uppercase tracking-widest mb-3 px-3 py-1 rounded-full"
            style={{ color: '#1E3A5F', backgroundColor: 'rgba(30,58,95,0.1)' }}
          >
            Community Love
          </span>
          <h2
            className="text-4xl md:text-5xl font-extrabold"
            style={{ color: '#0F1E2E', fontFamily: 'Montserrat, sans-serif' }}
          >
            What Riders Are Saying
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-2xl shadow-sm p-6 flex flex-col gap-4"
              style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}
            >
              <div className="flex gap-1 text-yellow-400 text-lg">
                {'★★★★★'}
              </div>
              <p
                className="text-gray-600 italic text-sm leading-relaxed flex-1"
                style={{ fontFamily: 'Open Sans, sans-serif' }}
              >
                "{t.quote}"
              </p>
              <hr className="border-gray-100" />
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {t.name}
                  </p>
                  <p className="text-xs text-gray-400" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
