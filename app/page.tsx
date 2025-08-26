export default function HomePage() {
  return (
    <section className="container-responsive py-16">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
          AN-Systems Software Consultancy
        </h1>
        <p className="mt-6 text-lg text-slate-700 max-w-prose mx-auto">
          We partner with organisations to deliver measurable outcomes across Data & AI, Cloud,
          Digital Engineering, Learning, Managed Services, QA, Cybersecurity, Talent & Organisation,
          and Technology Transformation.
        </p>
        <div className="mt-8 flex gap-4 justify-center">
          <a href="/services" className="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 transition-colors shadow-sm">
            Explore Services
          </a>
          <a href="#contact" className="inline-flex items-center rounded-md bg-white px-4 py-2 font-semibold text-slate-900 hover:bg-slate-50 transition-colors border border-slate-300 shadow-sm">
            Contact Us
          </a>
        </div>
      </div>

      <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {highlights.map((h) => (
          <div key={h.title} className="rounded-lg bg-white p-6 text-slate-900 shadow-sm ring-1 ring-slate-200 hover:shadow-md hover:ring-blue-200 transition-all duration-200">
            <h3 className="font-semibold text-lg text-slate-900">{h.title}</h3>
            <p className="mt-2 text-slate-700">{h.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

const highlights = [
  { title: 'Outcome Focused', desc: 'We drive value with clear, measurable business outcomes.' },
  { title: 'Enterprise-Grade', desc: 'Security, scalability, and reliability are built-in from day one.' },
  { title: 'Modern Delivery', desc: 'Cloud-native, DevOps-first and automation at every step.' }
]

