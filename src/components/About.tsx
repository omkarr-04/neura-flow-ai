import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '../lib/motion'

const pillars = [
  {
    title: 'Permissions that stick',
    body: 'Roles, approvals, and an audit log on every step. Roll back a change without guessing who signed off.',
  },
  {
    title: 'Your models, routed',
    body: 'Point NeuraFlow at the providers you already pay for. Split traffic by environment and watch spend per workspace.',
  },
  {
    title: 'Humans when it matters',
    body: 'Queue edge cases with full context. Reviewers see the payload, the policy hit, and suggested next steps.',
  },
]

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            <p className="text-sm font-semibold uppercase tracking-wider text-violet-400">Why NeuraFlow</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Fewer tools. Fewer surprises.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-400">
              Most teams bolt scripts onto five different products and hope nothing drifts. NeuraFlow is the single surface
              where workflows are authored, shipped, and observed—so ops, engineering, and compliance share one source of
              truth.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-slate-400">
              <li className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />
                SOC 2 Type II in progress · DPA available
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />
                Solutions support for enterprise rollouts
              </li>
            </ul>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid gap-4"
          >
            {pillars.map((p) => (
              <motion.article
                key={p.title}
                variants={fadeUp}
                whileHover={{ y: -2, borderColor: 'rgba(167, 139, 250, 0.35)' }}
                transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm"
              >
                <h3 className="text-lg font-semibold text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.body}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
