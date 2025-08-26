export default function CybersecurityPage() {
  return (
    <Section title="Cybersecurity">
      <P>
        Secure by design with pragmatic controls and continuous assurance integrated into
        delivery.
      </P>
      <List items={[
        'Security strategy and risk',
        'DevSecOps and threat modelling',
        'Vulnerability management',
        'Compliance and governance'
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

