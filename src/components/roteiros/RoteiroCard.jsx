import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Clock, Gauge, ArrowRight } from 'lucide-react'
import Badge from '../ui/Badge'
import { scaleIn } from '../../lib/animations'

export default function RoteiroCard({ roteiro }) {
  return (
    <motion.article variants={scaleIn} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full">
      <div className="relative h-52 overflow-hidden">
        <Link to={`/roteiros/${roteiro.slug}`} aria-label={`Ver detalhes do roteiro ${roteiro.title}`} className="block w-full h-full">
          <img
            src={roteiro.image}
            alt={roteiro.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 cursor-pointer"
            loading="lazy"
          />
        </Link>
        <div className="absolute top-3 left-3 pointer-events-none">
          <Badge label={roteiro.category} />
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-heading text-xl font-bold text-brand-green-dark mb-2 group-hover:text-brand-green transition-colors">
          <Link to={`/roteiros/${roteiro.slug}`}>{roteiro.title}</Link>
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">
          {roteiro.shortDescription}
        </p>

        <div className="flex items-center gap-4 text-gray-500 text-sm mb-5 mt-auto">
          <span className="flex items-center gap-1.5">
            <Clock size={14} className="text-brand-green" /> {roteiro.duration}
          </span>
          <span className="flex items-center gap-1.5">
            <Gauge size={14} className="text-brand-green" /> {roteiro.difficulty}
          </span>
        </div>

        <Link
          to={`/roteiros/${roteiro.slug}`}
          className="flex items-center justify-center gap-2 w-full border-2 border-brand-green text-brand-green py-2.5 rounded-full text-sm font-semibold hover:bg-brand-green hover:text-white transition-all duration-200"
          aria-label={`Ver detalhes do roteiro ${roteiro.title}`}
        >
          Ver detalhes <ArrowRight size={14} />
        </Link>
      </div>
    </motion.article>
  )
}
