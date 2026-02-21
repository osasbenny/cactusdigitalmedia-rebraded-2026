import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Calendar, User, ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Hero } from '@/components/design-system/Hero';
import { Section, SectionHeader, CTASection } from '@/components/design-system/Sections';
import { blogPosts } from '@/data/content';

/**
 * Insights (Blog) Page
 * 
 * Blog articles and thought leadership content
 */

export default function Insights() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = Array.from(new Set(blogPosts.map((post) => post.category)));

  const filteredPosts = selectedCategory
    ? blogPosts.filter((post) => post.category === selectedCategory)
    : blogPosts;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <Hero
        headline="Insights & Articles"
        subheadline="Blog"
        description="Thought leadership, tips, and insights on digital transformation and technology."
        className="mt-20"
      />

      {/* Blog Section */}
      <Section className="bg-background">
        <div className="container">
          <SectionHeader
            title="Latest Articles"
            subtitle="Insights"
            centered
          />

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                selectedCategory === null
                  ? 'bg-accent text-accent-foreground'
                  : 'bg-muted text-foreground hover:bg-muted/80'
              }`}
            >
              All Articles
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-accent text-accent-foreground'
                    : 'bg-muted text-foreground hover:bg-muted/80'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Blog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, idx) => (
              <motion.div
                key={post.id}
                className="bg-card rounded-2xl overflow-hidden border border-border hover:border-accent/50 transition-colors group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-muted">
                  <motion.img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                  <span className="absolute bottom-4 left-4 px-3 py-1 bg-accent text-accent-foreground text-xs font-semibold rounded-full">
                    {post.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col gap-4">
                  <div>
                    <h3 className="text-heading-md mb-2 group-hover:text-accent transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-body-md text-foreground/70">{post.excerpt}</p>
                  </div>

                  {/* Meta */}
                  <div className="flex items-center gap-4 text-sm text-foreground/60 pt-4 border-t border-border">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                  </div>

                  {/* Read More */}
                  <Link href={`/insights/${post.id}`}>
                    <a className="inline-flex items-center gap-2 text-accent hover:gap-3 transition-all font-medium">
                      Read More <ArrowRight className="w-4 h-4" />
                    </a>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Newsletter Section */}
      <Section className="bg-gradient-to-r from-accent/5 to-accent/10 border border-accent/20 rounded-3xl">
        <div className="container max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-display-md mb-4">Stay Updated</h2>
            <p className="text-body-lg text-foreground/70 mb-8">
              Subscribe to our newsletter for the latest insights and industry trends.
            </p>
            <form className="flex gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-2xl bg-background border border-border text-foreground placeholder:text-foreground/50 focus:outline-none focus:border-accent"
                required
              />
              <button
                type="submit"
                className="btn-primary px-6 py-3"
              >
                Subscribe
              </button>
            </form>
          </motion.div>
        </div>
      </Section>

      {/* CTA Section */}
      <CTASection
        title="Ready to Transform Your Business?"
        description="Let's discuss how our insights can help you achieve your goals."
        primaryCTA={{ label: 'Get in Touch', href: '/contact' }}
        secondaryCTA={{ label: 'View Our Services', href: '/services' }}
        className="my-24"
      />

      <Footer />
    </div>
  );
}
