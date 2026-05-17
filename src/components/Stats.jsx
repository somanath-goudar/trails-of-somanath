const stats = [
  { value: '25,000+', label: 'Kilometres Ridden' },
  { value: '120+', label: 'Trails Explored' },
  { value: '50K+', label: 'Community Followers' },
  { value: '4.9★', label: 'Viewer Rating' },
]

export default function Stats() {
  return (
    <section className="py-14" style={{ backgroundColor: '#1E3A5F' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div
                className="text-4xl md:text-5xl font-extrabold mb-2"
                style={{ color: '#F5C518', fontFamily: 'Montserrat, sans-serif' }}
              >
                {s.value}
              </div>
              <div
                className="text-sm md:text-base font-semibold text-gray-300 tracking-wide uppercase"
                style={{ fontFamily: 'Open Sans, sans-serif' }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
