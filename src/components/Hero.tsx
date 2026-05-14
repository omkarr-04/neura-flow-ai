import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '../lib/motion'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-24 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-600/40 via-fuchsia-500/20 to-cyan-400/30 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-3xl min-w-0 text-center"
        >
          <motion.div variants={fadeUp} className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-300 backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
            </span>
            NeuraFlow 2.0 is live
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-balance break-words bg-gradient-to-b from-white via-white to-slate-400 bg-clip-text text-4xl font-semibold tracking-tight text-transparent sm:text-5xl sm:leading-[1.08] lg:text-6xl"
          >
            AI workflows you can run, read, and own
          </motion.h1>

          <motion.p variants={fadeUp} className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-slate-400 sm:text-lg">
            One place to wire tools and models, ship guarded automations, and see cost, errors, and approvals in the same
            timeline.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:justify-center sm:gap-4">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 px-8 py-3.5 text-sm font-semibold text-white shadow-xl shadow-violet-600/25 sm:w-auto"
            >
              Get access
            </motion.a>
            <motion.a
              href="#features"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex w-full items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:border-violet-400/40 hover:bg-white/10 sm:w-auto"
            >
              View product
            </motion.a>
          </motion.div>

          <motion.dl
            variants={fadeUp}
            className="mt-14 grid grid-cols-2 gap-x-4 gap-y-6 border-t border-white/10 pt-10 sm:grid-cols-4 sm:gap-6"
          >
            {[
              { k: '99.95%', v: 'Uptime SLA' },
              { k: '4.2M', v: 'Runs / month' },
              { k: '180+', v: 'Integrations' },
              { k: '<120ms', v: 'p50 latency' },
            ].map((s) => (
              <div key={s.k} className="min-w-0 text-center">
                <dt className="text-lg font-semibold tabular-nums text-white sm:text-xl">{s.k}</dt>
                <dd className="mt-1 text-xs text-slate-500 sm:text-sm">{s.v}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-16 max-w-5xl min-w-0"
        >
          <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-transparent p-px shadow-2xl shadow-black/50">
            <div className="overflow-hidden rounded-[15px] bg-[#0c0c12]/90 backdrop-blur-xl">
              <div className="flex min-w-0 items-center gap-2 border-b border-white/5 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-3 min-w-0 truncate text-left text-xs text-slate-500">
                  console.neuraflow.ai · pipelines
                </span>
              </div>
              <div className="grid gap-0 lg:grid-cols-[1fr_280px]">
                <div className="border-b border-white/5 p-5 lg:border-b-0 lg:border-r">
                  <p className="text-xs font-medium uppercase tracking-wider text-violet-300/90">Pipeline</p>
                  <p className="mt-2 text-sm text-slate-300">
                    Onboarding — <span className="text-emerald-400">Healthy</span>
                  </p>
                  <div className="mt-4 space-y-2">
                    {['Parse CRM event', 'Policy checks', 'Route to review'].map((step, i) => (
                      <div
                        key={step}
                        className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.03] px-3 py-2.5 text-xs text-slate-400"
                      >
                        <span className="flex items-center gap-2">
                          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-violet-500/20 text-[10px] font-bold text-violet-200">
                            {i + 1}
                          </span>
                          {step}
                        </span>
                        <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                          OK
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-xs font-medium uppercase tracking-wider text-cyan-300/90">Assistant</p>
                  <div className="mt-3 space-y-2 text-xs leading-relaxed text-slate-400">
                    <p className="rounded-xl rounded-tl-sm border border-white/10 bg-white/5 p-3 text-slate-300">
                      Three rows failed validation last night. Want the diff against the baseline run?
                    </p>
                    <p className="rounded-xl rounded-tr-sm border border-violet-500/20 bg-violet-500/10 p-3 text-violet-100/90">
                      Yes—only show what would change an invoice.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
