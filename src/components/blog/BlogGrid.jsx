import { motion } from 'framer-motion'
import BlogCard from './BlogCard'
import { staggerContainer } from '../../lib/animations'

export default function BlogGrid({ posts }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {posts.map((post) => (
        <BlogCard key={post.id} post={post} />
      ))}
    </motion.div>
  )
}
