import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '../lib/motion'

const plans = [
  {
    name: 'Starter',
    price: '$0',
    period: '/ month',
    blurb: 'Prototype flows with guardrails. Caps keep usage predictable while you learn the product.',
    cta: 'Create workspace',
    highlighted: false,
    features: ['3 active workflows', '1k AI credits / mo', 'Community support', 'Core analytics'],
  },
  {
    name: 'Growth',
    price: '$149',
    period: '/ seat / mo',
    blurb: 'For teams running production workloads together. SAML, pooled credits, and alerts included.',
    cta: 'Start 14-day trial',
    highlighted: true,
    features: [
      'Unlimited workflows',
      '50k pooled credits / mo',
      'SAML SSO',
      'Alerts & saved views',
      'Slack and Linear sync',
    ],
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    blurb: 'Private networking, custom retention, and a partner for design reviews, rollouts, and audits.',
    cta: 'Contact sales',
    highlighted: false,
    features: [
      'Named success lead',
      'VPC and private networking',
      'Data retention you define',
      '24/7 priority support',
      'Invoice billing',
    ],
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mx-auto max-w-2xl min-w-0 text-center"
        >
          <motion.p variants={fadeUp} className="text-sm font-semibold uppercase tracking-wider text-violet-400">
            Pricing
          </motion.p>
          <motion.h2 variants={fadeUp} className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Start small. Grow without a rewrite.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-base text-slate-400">
            Metered AI credits on paid tiers. Change plans when usage changes—Growth has no annual lock-in.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-14 grid gap-6 lg:grid-cols-3"
        >
          {plans.map((plan) => (
            <motion.article
              key={plan.name}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              className={`relative flex min-w-0 flex-col rounded-2xl border p-8 ${
                plan.highlighted
                  ? 'border-violet-500/50 bg-gradient-to-b from-violet-600/20 via-[#0c0c12] to-[#0c0c12] shadow-xl shadow-violet-600/20'
                  : 'border-white/10 bg-white/[0.02]'
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
                  Most teams start here
                </span>
              )}
              <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
              <p className="mt-2 min-w-0 text-sm leading-relaxed text-slate-400">{plan.blurb}</p>
              <p className="mt-6 flex min-w-0 flex-wrap items-baseline gap-1">
                <span className="text-4xl font-semibold tracking-tight text-white">{plan.price}</span>
                {plan.period && <span className="text-sm text-slate-500">{plan.period}</span>}
              </p>
              <ul className="mt-8 flex-1 space-y-3 text-sm text-slate-300">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex gap-2">
                    <span className="mt-0.5 text-emerald-400" aria-hidden>
                      ✓
                    </span>
                    {feat}
                  </li>
                ))}
              </ul>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`mt-8 inline-flex w-full items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  plan.highlighted
                    ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-600/25'
                    : 'border border-white/15 bg-white/5 text-white hover:border-violet-400/40 hover:bg-white/10'
                }`}
              >
                {plan.cta}
              </motion.a>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
