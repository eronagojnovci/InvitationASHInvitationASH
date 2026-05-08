import Hero from '../components/Hero'
import Photo from '../components/Photo'
import Story from '../components/Story'
import DateTime from '../components/DateTime'
import Countdown from '../components/Countdown'
import Signature from '../components/Signature'
import Petals from '../components/Petals'
import { inviteNames } from '../inviteConfig'

const coupleAlt = `${inviteNames.first} & ${inviteNames.second}`

export default function Home() {
  return (
    <main className="grain relative min-h-screen overflow-hidden">
      <Petals />

      <div className="relative z-10 mx-auto w-full max-w-3xl">
        <Hero />

        <Photo
          src="/couple-1.png"
          alt={coupleAlt}
          rotate={-2}
          shape="arch"
          caption="—  bashkë, gjithmonë  —"
        />

        <Story />

        <Photo
          src="/couple-2.png"
          alt={coupleAlt}
          rotate={2}
          shape="rect"
        />

        <DateTime />

        <Countdown />

        <Signature />
      </div>

      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 bottom-0 z-[2] h-32"
        style={{
          background:
            'linear-gradient(180deg, transparent 0%, rgba(239, 220, 206, 0.65) 100%)',
        }}
      />
    </main>
  )
}
