import { motion } from 'framer-motion'
import { inviteNames, inviteEvent } from '../inviteConfig'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 1.1, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center px-6 pt-10 text-center">
      <motion.p
        custom={0}
        initial="hidden"
        animate="show"
        variants={fadeUp}
        className="font-eyebrow text-[10px] text-[var(--mauve-deep)]/80 sm:text-xs"
      >
        {inviteEvent.heroEyebrow}
      </motion.p>

      <motion.div
        custom={1}
        initial="hidden"
        animate="show"
        variants={fadeUp}
        className="mt-8 flex flex-col items-center"
      >
        <h1 className="font-display text-[15vw] leading-[0.95] text-[var(--mauve-deep)] sm:text-[110px] md:text-[140px] lg:text-[170px]">
          {inviteNames.first}
        </h1>

        <span className="my-2 font-script text-5xl text-[var(--rose-gold)] sm:my-3 sm:text-6xl md:text-7xl">
          &amp;
        </span>

        <h1 className="font-display text-[15vw] leading-[0.95] text-[var(--mauve-deep)] sm:text-[110px] md:text-[140px] lg:text-[170px]">
          {inviteNames.second}
        </h1>
      </motion.div>

      <motion.div
        custom={2}
        initial="hidden"
        animate="show"
        variants={fadeUp}
        className="mt-10 flex flex-col items-center gap-3"
      >
        <div className="divider-flourish w-44 sm:w-56">
          <span className="font-eyebrow text-[10px] text-[var(--rose-gold)] sm:text-xs">
            Fejesa
          </span>
        </div>

        <p className="max-w-md font-serif-italic text-base text-[var(--mauve)] sm:text-lg">
          Ju ftojmë të ndani me ne një mbrëmje të veçantë,
          <br className="hidden sm:block" /> të mbushur me dashuri, kujtime dhe gëzim.
        </p>
      </motion.div>
    </section>
  )
}
