import { motion } from 'framer-motion'
import { fadeInUp } from '../../lib/animations'

export default function InternalHero({ title, subtitle, image, overlay = 'from-black/70 via-black/40 to-black/20' }) {
  return (
    <section
      className="relative h-64 md:h-80 flex items-end pb-12 overflow-hidden"
      style={{ backgroundImage: `url(${image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      aria-label={`Banner da página: ${title}`}
    >
      <div className={`absolute inset-0 bg-gradient-to-t ${overlay}`} />
      <div className="container relative z-10">
        <motion.div variants={fadeInUp} initial="hidden" animate="visible">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white text-shadow">
            {title}
          </h1>
          {subtitle && <p className="text-white/90 text-lg mt-2">{subtitle}</p>}
        </motion.div>
      </div>
    </section>
  )
}
