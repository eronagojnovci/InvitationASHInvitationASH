import { motion } from 'framer-motion'
import { inviteEvent } from '../inviteConfig'

export default function DateTime() {
  return (
    <section className="relative px-6 py-14 sm:py-18">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-2xl"
      >
        <div className="flex flex-col items-center gap-9 text-center sm:gap-10">
          <p className="font-eyebrow text-[9px] normal-case tracking-[0.28em] text-[var(--mauve-deep)]/70 sm:text-[10px] [text-transform:none]">
            Ruaje momentin
          </p>

          <div className="grid w-full max-w-lg grid-cols-3 items-end gap-3 px-1 sm:gap-8">
            <div className="flex min-w-0 flex-col items-center justify-end pb-1">
              <span className="font-eyebrow text-[9px] text-[var(--mauve)]/75 sm:text-[10px]">
                {inviteEvent.weekdayShort}
              </span>
              <span className="mt-2 font-display text-[clamp(2.1rem,8vw,3.5rem)] leading-[1.02] text-[var(--mauve-deep)] sm:text-6xl">
                {inviteEvent.monthName}
              </span>
            </div>

            <div className="flex flex-col items-center justify-end">
              <div className="h-px w-10 bg-[var(--rose-gold)]/55 sm:w-12" />
              <span className="font-display text-[clamp(3.75rem,16vw,8rem)] leading-none text-[var(--mauve-deep)] tabular-nums">
                {inviteEvent.day}
              </span>
              <div className="h-px w-10 bg-[var(--rose-gold)]/55 sm:w-12" />
            </div>

            <div className="flex min-w-0 flex-col items-center justify-end pb-1">
              <span className="font-eyebrow text-[9px] text-[var(--mauve)]/75 sm:text-[10px]">
                Viti
              </span>
              <span className="mt-2 font-display text-[clamp(1.85rem,7vw,3rem)] leading-none text-[var(--mauve-deep)] tabular-nums sm:text-5xl">
                {inviteEvent.year}
              </span>
            </div>
          </div>

          <div className="divider-flourish w-full max-w-xs sm:max-w-md">
            <span className="font-eyebrow whitespace-nowrap text-[9px] text-[var(--mauve-deep)]/85 sm:text-[10px]">
              Nga ora {inviteEvent.time}
            </span>
          </div>

          <div className="flex max-w-md flex-col items-center gap-0.5">
            <p className="font-display text-[clamp(1.35rem,4.5vw,1.85rem)] leading-tight text-[var(--mauve-deep)] sm:text-3xl">
              {inviteEvent.venue}
            </p>
            <p className="font-serif-italic text-base text-[var(--mauve)] sm:text-xl">
              {inviteEvent.city}
            </p>
          </div>

          <p className="max-w-md font-serif-italic text-base leading-relaxed text-[var(--mauve)]/88 sm:text-lg">
            Të dashur miq dhe familje, ky është momenti që kemi ëndërruar —
            <br className="hidden sm:block" /> dhe ëndrra duhet ndarë.
          </p>
        </div>
      </motion.div>
    </section>
  )
}
