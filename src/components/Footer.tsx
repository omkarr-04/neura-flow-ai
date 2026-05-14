import { motion } from 'framer-motion'

const footerLinks = [
  { label: 'Privacy', href: '#' },
  { label: 'Terms', href: '#' },
  { label: 'Security', href: '#' },
  { label: 'Status', href: '#' },
]

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-12">
      <div className="mx-auto flex min-w-0 max-w-6xl flex-col gap-8 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-2"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 text-sm font-bold text-white">
            N
          </span>
          <div>
            <p className="text-sm font-semibold text-white">NeuraFlow</p>
            <p className="text-xs text-slate-500">© {new Date().getFullYear()} NeuraFlow Labs, Inc.</p>
          </div>
        </motion.div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400">
          {footerLinks.map((l) => (
            <a key={l.label} href={l.href} className="transition hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>

        <p className="max-w-xs text-xs leading-relaxed text-slate-600">
          AI workflow control plane—design, run, and review in one place.
        </p>
      </div>
    </footer>
  )
}
