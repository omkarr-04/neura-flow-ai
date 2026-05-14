import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '../lib/motion'

const quotes = [
  {
    quote:
      'We stopped dragging logs into a chat window. The assistant already knows our tables, so triage is faster and less brittle.',
    name: 'Priya Desai',
    role: 'VP Engineering, Northbeam Logistics',
  },
  {
    quote:
      'Finance asked for receipts on an AI step. We could show the run, the policy, and the approver. That ended a three-week thread.',
    name: 'Marcus Chen',
    role: 'Head of Data, Helix Health Systems',
  },
  {
    quote:
      'We shipped a change on Tuesday. I kept waiting for the pager spike. It never came—which is the best review I can give.',
    name: 'Elena Rossi',
    role: 'Director of Ops, LumenGrid',
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mx-auto max-w-2xl min-w-0 text-center"
        >
          <motion.p variants={fadeUp} className="text-sm font-semibold uppercase tracking-wider text-cyan-400">
            Customers
          </motion.p>
          <motion.h2 variants={fadeUp} className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Teams shipping with NeuraFlow
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-base text-slate-400">
            Early partners across logistics, health data, and infrastructure operations.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-14 grid gap-6 md:grid-cols-3"
        >
          {quotes.map((t) => (
            <motion.figure
              key={t.name}
              variants={fadeUp}
              whileHover={{ scale: 1.02, borderColor: 'rgba(148, 163, 184, 0.25)' }}
              className="flex flex-col rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-transparent p-6"
            >
              <blockquote className="min-w-0 flex-1 text-sm leading-relaxed text-slate-300">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 border-t border-white/10 pt-5">
                <p className="text-sm font-semibold text-white">{t.name}</p>
                <p className="mt-1 text-xs text-slate-500">{t.role}</p>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
