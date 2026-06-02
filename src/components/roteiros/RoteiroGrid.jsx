import { motion } from 'framer-motion'
import RoteiroCard from './RoteiroCard'
import { staggerContainer } from '../../lib/animations'

export default function RoteiroGrid({ roteiros }) {
  if (!roteiros || roteiros.length === 0) {
    return (
      <div className="text-center py-16 text-gray-500">
        <p className="text-lg">Nenhum roteiro encontrado para este filtro.</p>
      </div>
    )
  }

  return (
    <motion.div
      key={roteiros.map((r) => r.id).join('-')}
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {roteiros.map((roteiro) => (
        <RoteiroCard key={roteiro.id} roteiro={roteiro} />
      ))}
    </motion.div>
  )
}
