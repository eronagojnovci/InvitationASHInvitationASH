import { motion } from 'framer-motion'
import { inviteNames } from '../inviteConfig'

export default function Signature() {
  return (
    <section className="relative px-6 py-16 text-center sm:py-22">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-xl"
      >
        <div className="divider-flourish mx-auto mb-10 max-w-[180px]">
          <span className="text-base">✦</span>
        </div>

        <p className="font-serif-italic text-lg leading-relaxed text-[var(--mauve)] sm:text-2xl">
          Me padurim presim ta festojmë këtë ditë
          <br className="hidden sm:block" /> të veçantë së bashku me ju.
        </p>

        <p className="mt-8 font-eyebrow text-[10px] text-[var(--rose-gold)] sm:text-xs">
          Me dashuri
        </p>

        <h2 className="mt-4 font-script text-5xl text-[var(--mauve-deep)] sm:text-7xl">
          {inviteNames.first} &amp; {inviteNames.second}
        </h2>

        <div className="mx-auto mt-8 h-px w-24 bg-gradient-to-r from-transparent via-[var(--rose-gold)]/60 to-transparent" />

        <p className="mt-6 font-script text-3xl text-[var(--rose-gold)] sm:text-4xl">
          {inviteNames.initials}
        </p>
      </motion.div>
    </section>
  )
}
