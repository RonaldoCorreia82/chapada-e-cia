import { useParams, Link, Navigate } from 'react-router-dom'
import SEO from '../components/seo/SEO'
import { articleSchema, breadcrumbSchema } from '../lib/seo'
import { motion } from 'framer-motion'
import { Clock, Calendar, ArrowLeft, MessageCircle, Share2 } from 'lucide-react'
import Badge from '../components/ui/Badge'
import BlogCard from '../components/blog/BlogCard'
import { getBlogPostBySlug, blogPosts } from '../data/blogPosts'
import { getWhatsAppLink } from '../lib/whatsapp'
import { fadeInUp, staggerContainer } from '../lib/animations'

export default function BlogPostPage() {
  const { slug } = useParams()
  const post = getBlogPostBySlug(slug)

  if (!post) return <Navigate to="/blog" replace />

  const relacionados = blogPosts.filter((p) => p.slug !== slug).slice(0, 3)

  const date = new Date(post.publishedAt).toLocaleDateString('pt-BR', {
    day: '2-digit', month: 'long', year: 'numeric',
  })

  const shareMsg = `Leia este artigo: ${post.title} — Chapada e Cia Ecoturismo`
  const shareUrl = `https://wa.me/?text=${encodeURIComponent(`${shareMsg}\nhttps://chapadaeciaecoturismo.com.br/blog/${post.slug}`)}`

  return (
    <>
      <SEO
        title={post.title}
        description={post.excerpt}
        canonical={`/blog/${post.slug}`}
        image={post.image}
        type="article"
        schema={{
          '@context': 'https://schema.org',
          '@graph': [
            articleSchema(post),
            breadcrumbSchema([
              { name: 'Início', url: '/' },
              { name: 'Blog', url: '/blog' },
              { name: post.title, url: `/blog/${post.slug}` },
            ]),
          ],
        }}
      />

      {/* Hero */}
      <section
        className="relative h-72 md:h-96 flex items-end pb-12 overflow-hidden"
        style={{ backgroundImage: `url(${post.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        aria-label={`Imagem do artigo: ${post.title}`}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
        <div className="container relative z-10">
          <Link to="/blog" className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm mb-4 transition-colors">
            <ArrowLeft size={16} /> Voltar para o Blog
          </Link>
          <motion.div variants={fadeInUp} initial="hidden" animate="visible">
            <Badge label={post.category} className="mb-3" />
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-white text-shadow max-w-2xl">
              {post.title}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Conteúdo */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Artigo */}
            <article className="lg:col-span-2">
              <div className="flex flex-wrap items-center gap-5 text-gray-500 text-sm mb-8 pb-6 border-b border-gray-100">
                <span className="flex items-center gap-1.5"><Clock size={14} /> {post.readTime} de leitura</span>
                <span className="flex items-center gap-1.5"><Calendar size={14} /> {date}</span>
                <span className="text-gray-400">Por {post.author}</span>
              </div>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
              >
                {post.content.split('\n\n').map((block, i) => {
                  const trimmed = block.trim()
                  if (trimmed.startsWith('## ')) {
                    return (
                      <motion.h2 key={i} variants={fadeInUp} className="font-heading text-2xl font-bold text-brand-green-dark mt-10 mb-4">
                        {trimmed.replace('## ', '')}
                      </motion.h2>
                    )
                  }
                  if (trimmed.startsWith('### ')) {
                    return (
                      <motion.h3 key={i} variants={fadeInUp} className="font-heading text-xl font-bold text-brand-green-dark mt-8 mb-3">
                        {trimmed.replace('### ', '')}
                      </motion.h3>
                    )
                  }
                  if (trimmed.startsWith('- ')) {
                    const items = trimmed.split('\n').filter((l) => l.startsWith('- '))
                    return (
                      <motion.ul key={i} variants={fadeInUp} className="list-disc list-inside space-y-2 my-4 text-gray-600">
                        {items.map((item, j) => {
                          const content = item.replace('- ', '')
                          const parts = content.split('**')
                          return (
                            <li key={j}>
                              {parts.map((part, k) =>
                                k % 2 === 1 ? <strong key={k}>{part}</strong> : part
                              )}
                            </li>
                          )
                        })}
                      </motion.ul>
                    )
                  }
                  return (
                    <motion.p key={i} variants={fadeInUp} className="mb-4 leading-relaxed">
                      {trimmed}
                    </motion.p>
                  )
                })}
              </motion.div>

              {/* Share */}
              <div className="mt-12 pt-8 border-t border-gray-100 flex items-center justify-between">
                <p className="text-gray-600 font-medium">Gostou? Compartilhe!</p>
                <a
                  href={shareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Compartilhar artigo no WhatsApp"
                  className="flex items-center gap-2 bg-green-500 hover:bg-green-400 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-colors"
                >
                  <Share2 size={15} /> Compartilhar no WhatsApp
                </a>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* CTA WhatsApp */}
                <div className="bg-brand-green-dark text-white rounded-2xl p-6">
                  <h3 className="font-heading text-lg font-bold mb-3">Pronto para explorar?</h3>
                  <p className="text-white/80 text-sm mb-5">Entre em contato e planeje sua aventura na Chapada Diamantina.</p>
                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Fale com a Chapada e Cia pelo WhatsApp"
                    className="flex items-center justify-center gap-2 w-full bg-green-500 hover:bg-green-400 text-white py-3 rounded-xl font-bold transition-colors"
                  >
                    <MessageCircle size={17} /> Fale com a Gente
                  </a>
                </div>

                {/* Posts relacionados */}
                <div>
                  <h3 className="font-heading text-lg font-bold text-brand-green-dark mb-4">Posts relacionados</h3>
                  <div className="space-y-3">
                    {relacionados.map((p) => (
                      <Link
                        key={p.id}
                        to={`/blog/${p.slug}`}
                        className="flex gap-3 group"
                        aria-label={`Ler artigo: ${p.title}`}
                      >
                        <img
                          src={p.image}
                          alt={p.title}
                          className="w-20 h-14 rounded-lg object-cover shrink-0"
                          loading="lazy"
                        />
                        <div>
                          <Badge label={p.category} className="text-xs mb-1" />
                          <p className="text-sm font-medium text-gray-700 group-hover:text-brand-green transition-colors line-clamp-2">
                            {p.title}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
