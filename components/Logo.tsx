import Image from 'next/image'

export default function Logo({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <Image src="/logo.png" alt="AN-Systems" width={40} height={40} priority />
      <span className="font-semibold tracking-wide text-slate-900">AN‑SYSTEMS</span>
    </div>
  )
}

