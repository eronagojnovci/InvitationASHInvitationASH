import { motion } from 'framer-motion'

export default function Story() {
  return (
    <section className="relative px-6 py-14 text-center sm:py-18">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-xl"
      >
        <p className="font-eyebrow text-[10px] text-[var(--rose-gold)] sm:text-xs">
          Ju ftojmë në fejesën tonë
        </p>

        <h2 className="mt-6 font-display text-3xl leading-tight text-[var(--mauve-deep)] sm:text-5xl md:text-6xl">
          Një kapitull i ri
          <br />
          <span className="font-serif-italic text-[var(--rose-gold)]">fillon këtu</span>
        </h2>

        <div className="divider-flourish mx-auto mt-10 max-w-[200px]">
          <span className="text-base">✦</span>
        </div>

        <p className="mt-8 font-serif-italic text-lg leading-relaxed text-[var(--mauve)] sm:text-xl">
          Pas shumë kujtimesh të bukura dhe momenteve plot lumturi, jemi të
          gëzuar të fillojmë kapitullin tonë të ri së bashku — dhe nuk do të
          ishte e plotë pa ju.
        </p>

        <p className="mt-6 font-serif-italic text-base text-[var(--mauve)]/80 sm:text-lg">
          Ju ftojmë të ndani këtë moment të veçantë me ne.
        </p>
      </motion.div>
    </section>
  )
}
