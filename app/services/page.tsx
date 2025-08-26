export default function ServicesPage() {
  return (
    <section className="container-responsive py-16">
      <h1 className="text-4xl font-extrabold text-slate-900">Services</h1>
      <p className="mt-4 text-slate-700 max-w-prose">
        From strategy to execution, our teams deliver end‑to‑end services across the
        following capabilities.
      </p>
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {serviceCards.map((s) => (
          <a key={s.href} href={s.href} className="block rounded-lg bg-white p-6 text-slate-900 hover:bg-slate-50 ring-1 ring-slate-200">
            <h3 className="font-semibold text-lg text-slate-900">{s.label}</h3>
            <p className="mt-2 text-slate-700 text-sm">{s.desc}</p>
          </a>
        ))}
      </div>
    </section>
  )
}

const serviceCards = [
  { href: '/services/data-ai', label: 'Data & AI', desc: 'Modern data platforms, ML engineering and analytics.' },
  { href: '/services/cloud', label: 'Cloud', desc: 'Architecture, migration, FinOps and platform engineering.' },
  { href: '/services/digital-engineering', label: 'Digital Engineering', desc: 'Product engineering, web/mobile, APIs.' },
  { href: '/services/learning', label: 'Learning', desc: 'Upskilling, enablement and academy programs.' },
  { href: '/services/managed-services', label: 'Managed Services', desc: 'SLA-backed operations with SRE practices.' },
  { href: '/services/software-testing-qa', label: 'Software Testing & QA', desc: 'Automation, performance and quality engineering.' },
  { href: '/services/cybersecurity', label: 'Cybersecurity', desc: 'Security strategy, DevSecOps and compliance.' },
  { href: '/services/talent-organisation', label: 'Talent & Organisation', desc: 'Org design, operating models and change.' },
  { href: '/services/technology-transformation', label: 'Technology Transformation', desc: 'Roadmaps, modernization and delivery at scale.' }
]

