import SEO from '../components/seo/SEO'
import { motion } from 'framer-motion'
import InternalHero from '../components/ui/InternalHero'
import BlogCard from '../components/blog/BlogCard'
import BlogGrid from '../components/blog/BlogGrid'
import { blogPosts } from '../data/blogPosts'
import { staggerContainer, scaleIn } from '../lib/animations'
import bannerBlog from '../assets/images/blog/banner-blog.webp'

export default function BlogPage() {
  const [featured, ...rest] = blogPosts

  return (
    <>
      <SEO
        title="Blog & Dicas sobre a Chapada Diamantina"
        description="Artigos sobre trilhas, cachoeiras, cultura baiana e dicas práticas para sua viagem à Chapada Diamantina. Lençóis, Bahia."
        canonical="/blog"
      />

      <InternalHero
        title="Blog & Dicas"
        subtitle="Tudo o que você precisa saber sobre a Chapada Diamantina"
        image={bannerBlog}
      />

      <section className="py-16 bg-white">
        <div className="container">
          {/* Post em destaque */}
          <div className="mb-12">
            <p className="text-brand-green-light font-semibold uppercase tracking-widest text-sm mb-6">Post em Destaque</p>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
            >
              <motion.div variants={scaleIn}>
                <BlogCard post={featured} featured />
              </motion.div>
            </motion.div>
          </div>

          {/* Grid dos demais */}
          <div>
            <p className="font-heading text-2xl font-bold text-brand-green-dark mb-8">Mais artigos</p>
            <BlogGrid posts={rest} />
          </div>
        </div>
      </section>
    </>
  )
}
