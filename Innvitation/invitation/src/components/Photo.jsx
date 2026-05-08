import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Photo({
  src,
  alt = '',
  caption,
  rotate = 0,
  shape = 'arch',
}) {
  const [errored, setErrored] = useState(false)

  const radiusClass =
    shape === 'arch'
      ? 'rounded-t-[280px] rounded-b-[40px]'
      : shape === 'oval'
      ? 'rounded-[50%]'
      : 'rounded-[36px]'

  return (
    <section className="relative flex flex-col items-center px-4 py-14 sm:py-18">
      <motion.div
        initial={{ opacity: 0, y: 60, rotate: rotate * 0.4 }}
        whileInView={{ opacity: 1, y: 0, rotate }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className={`group relative w-full max-w-[340px] sm:max-w-[420px] ${radiusClass} overflow-hidden`}
        style={{
          aspectRatio: '3 / 4',
          boxShadow:
            '0 30px 60px -25px rgba(75, 51, 56, 0.35), 0 8px 24px -12px rgba(184, 134, 113, 0.4)',
        }}
      >
        <div
          className={`absolute inset-0 ${radiusClass}`}
          style={{
            background:
              'linear-gradient(160deg, #f5e1d4 0%, #ebd4c8 45%, #d4a59a 100%)',
          }}
        />

        {!errored && src && (
          <img
            src={src}
            alt={alt}
            onError={() => setErrored(true)}
            loading="lazy"
            className={`relative h-full w-full object-cover ${radiusClass}`}
          />
        )}

        {errored && (
          <div className="relative flex h-full w-full flex-col items-center justify-center gap-3 text-[var(--mauve)]/70">
            <svg
              width="44"
              height="44"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="opacity-70"
            >
              <path d="M12 21s-7-4.534-7-10a4 4 0 0 1 7-2.646A4 4 0 0 1 19 11c0 5.466-7 10-7 10z" />
            </svg>
            <span className="font-eyebrow text-[10px]">Foto e Qiftit</span>
          </div>
        )}

        <div
          className={`pointer-events-none absolute inset-0 ${radiusClass}`}
          style={{
            background:
              'linear-gradient(180deg, rgba(255,246,239,0) 55%, rgba(75,51,56,0.18) 100%)',
          }}
        />

        <div
          className={`pointer-events-none absolute inset-1 ${radiusClass} border border-[var(--cream)]/45`}
        />
      </motion.div>

      {caption && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.9 }}
          className="mt-6 font-serif-italic text-sm text-[var(--mauve)]/80 sm:text-base"
        >
          {caption}
        </motion.p>
      )}
    </section>
  )
}
