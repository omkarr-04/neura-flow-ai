import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '../lib/motion'

const features = [
  {
    title: 'Visual pipelines',
    description:
      'Branching flows, retries, and fallbacks without YAML tours. Promote from staging with checks you define—not a spreadsheet.',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    accent: 'from-violet-500 to-fuchsia-500',
  },
  {
    title: 'Run analytics',
    description:
      'Throughput, error budgets, and drift in one view. Filter by team, customer, or workflow and save the slices your on-call actually uses.',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
        />
      </svg>
    ),
    accent: 'from-cyan-400 to-blue-500',
  },
  {
    title: 'Shared workspace',
    description:
      'Comments on runs, approval queues, and shared definitions. Slack, Linear, and Jira stay in sync so handoffs do not start from zero.',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
    ),
    accent: 'from-emerald-400 to-teal-500',
  },
  {
    title: 'Ops copilot',
    description:
      'Ask in plain language against your schemas and recent runs. Get likely causes, suggested fixes, and diffs you can paste back into the builder.',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
        />
      </svg>
    ),
    accent: 'from-amber-400 to-orange-500',
  },
]

export function Features() {
  return (
    <section id="features" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mx-auto max-w-2xl min-w-0 text-center"
        >
          <motion.p variants={fadeUp} className="text-sm font-semibold uppercase tracking-wider text-cyan-400">
            Product
          </motion.p>
          <motion.h2 variants={fadeUp} className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            From draft workflow to on-call calm
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-base text-slate-400">
            Strong defaults where they save time. Escape hatches everywhere else.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-14 grid gap-6 sm:grid-cols-2"
        >
          {features.map((f) => (
            <motion.article
              key={f.title}
              variants={fadeUp}
              whileHover={{ y: -6, transition: { type: 'spring', stiffness: 420, damping: 26 } }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent p-px shadow-lg shadow-black/20 transition-[box-shadow] hover:shadow-violet-500/10"
            >
              <div className="h-full rounded-[15px] bg-[#0a0a10]/95 p-6 sm:p-8">
                <div
                  className={`inline-flex rounded-xl bg-gradient-to-br ${f.accent} p-2.5 text-white shadow-lg`}
                >
                  {f.icon}
                </div>
                <h3 className="mt-5 text-xl font-semibold text-white">{f.title}</h3>
                <p className="mt-3 min-w-0 text-sm leading-relaxed text-slate-400">{f.description}</p>
                <p className="mt-6 text-sm font-medium text-violet-300 opacity-0 transition group-hover:opacity-100">
                  Open overview →
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
