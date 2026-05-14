import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '../lib/motion'

const faqs = [
  {
    q: 'What is NeuraFlow for?',
    a: 'It is the layer where you design AI-backed workflows, run them against your systems, and see what happened—latency, errors, cost, and who approved what.',
  },
  {
    q: 'How do AI credits work?',
    a: 'Paid plans include a monthly pool. Overage is billed at the same per-credit rate, with caps you can set per workspace. Starter includes a small pool so you can prototype without a card.',
  },
  {
    q: 'Can we bring our own models?',
    a: 'Yes. Connect the providers you already use, route traffic by environment, and keep prompts and outputs in your audit trail.',
  },
  {
    q: 'Do you support SSO?',
    a: 'Growth includes SAML SSO. Enterprise adds SCIM, session policies, and tighter controls for regulated teams.',
  },
  {
    q: 'Where does data live?',
    a: 'NeuraFlow is hosted on infrastructure with encryption in transit and at rest. Enterprise can use a VPC, private networking, and custom retention windows.',
  },
  {
    q: 'What happens when we need help?',
    a: 'Growth gets standard support with clear SLAs. Enterprise gets a named contact, faster response times, and shared channels for rollout and reviews.',
  },
]

export function FAQ() {
  return (
    <section id="faq" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mx-auto max-w-2xl min-w-0 text-center"
        >
          <motion.p variants={fadeUp} className="text-sm font-semibold uppercase tracking-wider text-violet-400">
            FAQ
          </motion.p>
          <motion.h2 variants={fadeUp} className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Questions, answered
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-base text-slate-400">
            Straight answers on billing, models, security, and how we work with your team.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="mx-auto mt-12 max-w-3xl min-w-0 space-y-3"
        >
          {faqs.map((item) => (
            <motion.details
              key={item.q}
              variants={fadeUp}
              className="group rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-1 backdrop-blur-sm open:bg-white/[0.04] open:shadow-lg open:shadow-black/20"
            >
              <summary className="cursor-pointer list-none py-4 text-left text-sm font-semibold text-white marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-3">
                  <span className="min-w-0 flex-1 leading-snug">{item.q}</span>
                  <span
                    className="mt-0.5 shrink-0 text-slate-500 transition group-open:rotate-45"
                    aria-hidden
                  >
                    +
                  </span>
                </span>
              </summary>
              <p className="border-t border-white/5 pb-4 pt-1 text-sm leading-relaxed text-slate-400">{item.a}</p>
            </motion.details>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
