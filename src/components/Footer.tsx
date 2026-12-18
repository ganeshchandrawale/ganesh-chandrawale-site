import Link from 'next/link'

const footerLinks = [
  { label: 'Home', href: '/' },
  { label: 'My Thinking', href: '/thinking/' },
  { label: 'Work', href: '/work/' },
  { label: 'Writing', href: '/writing/' },
  { label: 'AI & Future of Work', href: '/writing/ai-future-of-work/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/#contact' },
]

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white/75 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start">
          <span className="font-display text-white font-bold tracking-tight">Ganesh Chandrawale</span>
          <span className="font-sans text-xs text-white/60 mt-0.5">
            Curiosity · Clarity · Practical impact
          </span>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-sans text-xs text-white/75 hover:text-white transition-colors py-1"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="font-sans text-xs text-white/50">
          © {new Date().getFullYear()} Ganesh Chandrawale
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-6 mt-8 pt-6 border-t border-white/10">
        <p className="font-sans text-xs text-white/60 leading-relaxed text-center">
          <span className="text-white/80 font-medium">Important note:</span> This website is a personal portfolio and thought-leadership space. All opinions, interpretations, and perspectives expressed here are my own and are shared in a personal capacity. Nothing on this site should be interpreted as representing the views, practices, or intellectual property of my employer or any past or present client.
        </p>
      </div>
    </footer>
  )
}
