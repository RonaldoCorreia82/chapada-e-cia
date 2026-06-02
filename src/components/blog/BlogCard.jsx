import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Clock, Calendar, ArrowRight } from 'lucide-react'
import Badge from '../ui/Badge'
import { scaleIn } from '../../lib/animations'

export default function BlogCard({ post, featured = false }) {
  const date = new Date(post.publishedAt).toLocaleDateString('pt-BR', {
    day: '2-digit', month: 'long', year: 'numeric',
  })

  if (featured) {
    return (
      <motion.article variants={scaleIn} className="group grid md:grid-cols-2 gap-0 bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
        <div className="relative h-64 md:h-auto overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute top-4 left-4">
            <Badge label={post.category} />
          </div>
        </div>
        <div className="p-8 flex flex-col justify-center">
          <span className="text-brand-green-light font-semibold text-xs uppercase tracking-widest mb-2">Destaque</span>
          <h2 className="font-heading text-2xl font-bold text-brand-green-dark mb-3 group-hover:text-brand-green transition-colors">
            {post.title}
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">{post.excerpt}</p>
          <div className="flex items-center gap-4 text-gray-400 text-sm mb-6">
            <span className="flex items-center gap-1.5"><Clock size={13} /> {post.readTime}</span>
            <span className="flex items-center gap-1.5"><Calendar size={13} /> {date}</span>
          </div>
          <Link
            to={`/blog/${post.slug}`}
            className="inline-flex items-center gap-2 bg-brand-green text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-brand-green-light transition-colors self-start"
            aria-label={`Ler artigo: ${post.title}`}
          >
            Ler artigo <ArrowRight size={14} />
          </Link>
        </div>
      </motion.article>
    )
  }

  return (
    <motion.article variants={scaleIn} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full">
      <div className="relative h-48 overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute top-3 left-3">
          <Badge label={post.category} />
        </div>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-heading text-lg font-bold text-brand-green-dark mb-2 group-hover:text-brand-green transition-colors line-clamp-2">
          {post.title}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">{post.excerpt}</p>
        <div className="flex items-center justify-between text-gray-400 text-xs mb-4 mt-auto">
          <span className="flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
          <span className="flex items-center gap-1"><Calendar size={12} /> {date}</span>
        </div>
        <Link
          to={`/blog/${post.slug}`}
          className="flex items-center justify-center gap-1.5 w-full border-2 border-brand-green text-brand-green py-2 rounded-full text-sm font-semibold hover:bg-brand-green hover:text-white transition-all duration-200"
          aria-label={`Ler artigo: ${post.title}`}
        >
          Ler mais <ArrowRight size={13} />
        </Link>
      </div>
    </motion.article>
  )
}
