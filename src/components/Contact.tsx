import { motion } from 'framer-motion'
import { type FormEvent, useState } from 'react'
import { fadeUp, staggerContainer } from '../lib/motion'

export function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid min-w-0 gap-12 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-600/15 via-[#0c0c12] to-cyan-500/10 p-px lg:grid-cols-2"
        >
          <motion.div variants={fadeUp} className="rounded-[calc(1.5rem-1px)] bg-[#08080d]/90 p-8 sm:p-10 lg:p-12">
            <p className="text-sm font-semibold uppercase tracking-wider text-violet-300">Contact</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Tell us what you are automating
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Send a short note and we will reply within one business day. If you have a vendor questionnaire, attach it—we
              answer them weekly.
            </p>
            <ul className="mt-8 space-y-4 text-sm text-slate-400">
              <li>
                <span className="block text-xs font-medium uppercase tracking-wider text-slate-500">Email</span>
                <a href="mailto:hello@neuraflow.ai" className="text-white hover:text-cyan-300">
                  hello@neuraflow.ai
                </a>
              </li>
              <li>
                <span className="block text-xs font-medium uppercase tracking-wider text-slate-500">HQ</span>
                1200 Market Street, Floor 4 · San Francisco, CA
              </li>
            </ul>
          </motion.div>

          <motion.div variants={fadeUp} className="rounded-[calc(1.5rem-1px)] bg-[#0a0a10]/95 p-8 sm:p-10 lg:p-12">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex h-full flex-col items-center justify-center text-center"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/20 text-2xl">
                  ✓
                </div>
                <p className="text-lg font-semibold text-white">Message received</p>
                <p className="mt-2 max-w-sm text-sm text-slate-400">
                  We will email you shortly. If this were wired to your stack, the same note would land in your CRM.
                </p>
              </motion.div>
            ) : (
              <form className="space-y-5" onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="name" className="block text-xs font-medium uppercase tracking-wider text-slate-500">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    placeholder="Alex Morgan"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none ring-violet-500/0 transition placeholder:text-slate-600 focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/30"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-medium uppercase tracking-wider text-slate-500">
                    Work email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/30"
                  />
                </div>
                <div>
                  <label htmlFor="company" className="block text-xs font-medium uppercase tracking-wider text-slate-500">
                    Company
                  </label>
                  <input
                    id="company"
                    name="company"
                    placeholder="Acme Inc."
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/30"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-xs font-medium uppercase tracking-wider text-slate-500">
                    Context
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Team size, stack, and the outcome you want."
                    className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/30"
                  />
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/25"
                >
                  Send
                </motion.button>
              </form>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
