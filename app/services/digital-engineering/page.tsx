export default function DigitalEngineeringPage() {
  return (
    <Section title="Digital Engineering">
      <P>
        High-quality product engineering across web, mobile and APIs. We ship fast with
        modern architectures and automated quality pipelines.
      </P>
      <List items={[
        'Full‑stack product delivery',
        'API and event-driven architectures',
        'DevOps and developer experience',
        'Design systems and accessibility'
      ]} />
    </Section>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="container-responsive py-16 text-white">
      <h1 className="text-4xl font-extrabold">{title}</h1>
      <div className="mt-6 space-y-6">{children}</div>
    </section>
  )
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="text-white/90 max-w-prose">{children}</p>
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="grid sm:grid-cols-2 gap-3">
      {items.map(i => (
        <li key={i} className="rounded bg-white/20 px-4 py-3 ring-1 ring-white/20">{i}</li>
      ))}
    </ul>
  )
}

