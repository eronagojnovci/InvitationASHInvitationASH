import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { inviteEvent } from '../inviteConfig'

const LABEL_ORDER = ['days', 'hours', 'minutes', 'seconds']
const LABELS = { days: 'Ditë', hours: 'Orë', minutes: 'Minuta', seconds: 'Sekonda' }

function getCountdown(eventMs) {
  const diff = Math.max(eventMs - Date.now(), 0)
  const totalSec = Math.floor(diff / 1000)
  const days = Math.floor(totalSec / 86400)
  const hours = Math.floor((totalSec % 86400) / 3600)
  const minutes = Math.floor((totalSec % 3600) / 60)
  const seconds = totalSec % 60
  return { days, hours, minutes, seconds }
}

function formatCount(value, key) {
  if (key === 'days') return String(value)
  return String(value).padStart(2, '0')
}

export default function Countdown() {
  const eventMs = useMemo(
    () => new Date(inviteEvent.isoStart).getTime(),
    [],
  )

  const [time, setTime] = useState(() => getCountdown(eventMs))

  useEffect(() => {
    setTime(getCountdown(eventMs))
    const t = setInterval(() => setTime(getCountdown(eventMs)), 1000)
    return () => clearInterval(t)
  }, [eventMs])

  return (
    <section className="relative px-6 py-14 text-center sm:py-18">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-3xl"
      >
        <p className="font-eyebrow text-[10px] text-[var(--rose-gold)] sm:text-xs">
          Numërimi mbrapsht
        </p>

        <h3 className="mt-4 font-display text-3xl text-[var(--mauve-deep)] sm:text-5xl">
          Deri në ditën tonë të madhe
        </h3>

        <div className="mt-10 grid grid-cols-4 gap-2 sm:gap-6">
          {LABEL_ORDER.map((key) => (
            <div
              key={key}
              className="flex flex-col items-center gap-2 px-1 sm:gap-3"
            >
              <div
                className="relative flex h-20 w-full items-center justify-center rounded-2xl backdrop-blur-sm sm:h-32"
                style={{
                  background:
                    'linear-gradient(160deg, rgba(255,250,243,0.7) 0%, rgba(245,225,212,0.55) 100%)',
                  border: '1px solid rgba(184, 134, 113, 0.25)',
                  boxShadow:
                    'inset 0 1px 0 rgba(255,255,255,0.6), 0 18px 30px -22px rgba(75,51,56,0.3)',
                }}
              >
                <span className="font-display text-3xl tabular-nums text-[var(--mauve-deep)] sm:text-6xl">
                  {formatCount(time[key], key)}
                </span>
              </div>
              <span className="font-eyebrow text-[9px] text-[var(--mauve)]/75 sm:text-[11px]">
                {LABELS[key]}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
