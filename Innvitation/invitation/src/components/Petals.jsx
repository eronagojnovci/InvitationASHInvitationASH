const PETALS = Array.from({ length: 14 }).map((_, i) => ({
  id: i,
  left: `${(i * 7.3 + 3) % 100}%`,
  size: 6 + ((i * 13) % 9),
  duration: 18 + ((i * 5) % 14),
  delay: -(((i * 3) % 22) + 1),
  hue: i % 3,
}))

const HUES = [
  'rgba(212, 165, 154, 0.55)',
  'rgba(184, 134, 113, 0.45)',
  'rgba(235, 212, 200, 0.7)',
]

export default function Petals() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
    >
      {PETALS.map((p) => (
        <span
          key={p.id}
          className="absolute block rounded-full blur-[1px]"
          style={{
            left: p.left,
            top: 0,
            width: p.size,
            height: p.size,
            background: HUES[p.hue],
            boxShadow: `0 0 ${p.size * 2}px ${HUES[p.hue]}`,
            animation: `drift-down ${p.duration}s linear ${p.delay}s infinite`,
          }}
        />
      ))}

      <span className="absolute left-[8%] top-[18%] h-[260px] w-[260px] rounded-full bg-[#ebd4c8]/40 blur-3xl float-slow" />
      <span className="absolute right-[6%] top-[42%] h-[320px] w-[320px] rounded-full bg-[#d4a59a]/30 blur-3xl float-slow" style={{ animationDelay: '-3s' }} />
      <span className="absolute left-[20%] bottom-[10%] h-[280px] w-[280px] rounded-full bg-[#f5e1d4]/60 blur-3xl float-slow" style={{ animationDelay: '-5s' }} />
    </div>
  )
}
