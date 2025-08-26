import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AN-Systems | Software Consultancy',
  description: 'AN-Systems Software Consultancy - Data & AI, Cloud, Digital Engineering, and more.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen flex flex-col">
          <SiteHeader />
          <main className="flex-1 relative z-10">
            {children}
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  )
}

import Logo from '@/components/Logo'

function SiteHeader() {
  return (
    <header className="border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-sm relative z-50">
      <div className="container-responsive flex items-center justify-between py-4">
        <Logo />
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-slate-700">
          <a className="hover:text-blue-600 transition-colors font-medium" href="/">Home</a>
          
          <div className="group relative">
            <a className="hover:text-blue-600 transition-colors font-medium flex items-center gap-1" href="/what-we-do">
              What we do
              <svg className="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </a>
            <div className="absolute left-0 mt-2 hidden group-hover:block z-50">
              <div className="rounded-md bg-white text-slate-900 shadow-lg ring-1 ring-slate-200 p-4 w-72">
                <div className="grid grid-cols-1 gap-2">
                  {serviceLinks.map(({ href, label }) => (
                    <a key={href} href={href} className="block rounded px-3 py-2 hover:bg-blue-50 hover:text-blue-600 text-sm">
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="group relative">
            <a className="hover:text-blue-600 transition-colors font-medium flex items-center gap-1" href="/who-we-are">
              Who we are
              <svg className="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </a>
            <div className="absolute left-0 mt-2 hidden group-hover:block z-50">
              <div className="rounded-md bg-white text-slate-900 shadow-lg ring-1 ring-slate-200 p-4 w-64">
                <div className="grid grid-cols-1 gap-2">
                  <a href="/about" className="block rounded px-3 py-2 hover:bg-blue-50 hover:text-blue-600 text-sm">About Us</a>
                  <a href="/leadership" className="block rounded px-3 py-2 hover:bg-blue-50 hover:text-blue-600 text-sm">Leadership</a>
                  <a href="/values" className="block rounded px-3 py-2 hover:bg-blue-50 hover:text-blue-600 text-sm">Values</a>
                  <a href="/culture" className="block rounded px-3 py-2 hover:bg-blue-50 hover:text-blue-600 text-sm">Culture</a>
                </div>
              </div>
            </div>
          </div>

          <div className="group relative">
            <a className="hover:text-blue-600 transition-colors font-medium flex items-center gap-1" href="/insights">
              Insights
              <svg className="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </a>
            <div className="absolute left-0 mt-2 hidden group-hover:block z-50">
              <div className="rounded-md bg-white text-slate-900 shadow-lg ring-1 ring-slate-200 p-4 w-64">
                <div className="grid grid-cols-1 gap-2">
                  <a href="/blog" className="block rounded px-3 py-2 hover:bg-blue-50 hover:text-blue-600 text-sm">Blog</a>
                  <a href="/research" className="block rounded px-3 py-2 hover:bg-blue-50 hover:text-blue-600 text-sm">Research</a>
                  <a href="/whitepapers" className="block rounded px-3 py-2 hover:bg-blue-50 hover:text-blue-600 text-sm">Whitepapers</a>
                  <a href="/case-studies" className="block rounded px-3 py-2 hover:bg-blue-50 hover:text-blue-600 text-sm">Case Studies</a>
                </div>
              </div>
            </div>
          </div>

          <a className="hover:text-blue-600 transition-colors font-medium" href="/careers">Careers</a>
          
          <a className="hover:text-blue-600 transition-colors font-medium" href="/newsroom">Newsroom</a>
          
          <a className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors font-medium" href="/contact">Contact us</a>
        </nav>

        {/* Mobile Menu Button */}
        <button className="md:hidden p-2 rounded-md text-slate-700 hover:text-blue-600 hover:bg-slate-100">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </header>
  )
}

function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="container-responsive py-8 text-slate-600 text-sm flex flex-col md:flex-row items-center justify-between gap-2">
        <p>© {new Date().getFullYear()} AN-Systems Software Consultancy. All rights reserved.</p>
      </div>
    </footer>
  )
}

const serviceLinks = [
  { href: '/services/data-ai', label: 'Data & AI' },
  { href: '/services/cloud', label: 'Cloud' },
  { href: '/services/digital-engineering', label: 'Digital Engineering' },
  { href: '/services/learning', label: 'Learning' },
  { href: '/services/managed-services', label: 'Managed Services' },
  { href: '/services/software-testing-qa', label: 'Software Testing & QA' },
  { href: '/services/cybersecurity', label: 'Cybersecurity' },
  { href: '/services/talent-organisation', label: 'Talent & Organisation' },
  { href: '/services/technology-transformation', label: 'Technology Transformation' }
]

