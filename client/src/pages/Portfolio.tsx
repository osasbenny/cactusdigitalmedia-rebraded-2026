import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Hero } from '@/components/design-system/Hero';
import { Section, SectionHeader, CTASection } from '@/components/design-system/Sections';
import { PortfolioCard } from '@/components/design-system/PremiumCard';
import { portfolioItems } from '@/data/content';

/**
 * Portfolio Page
 * 
 * Showcase of all projects with filtering capabilities
 */

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = Array.from(
    new Set(portfolioItems.map((item) => item.category))
  );

  const filteredItems = selectedCategory
    ? portfolioItems.filter((item) => item.category === selectedCategory)
    : portfolioItems;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <Hero
        headline="Our Portfolio"
        subheadline="Featured Work"
        description="Explore our collection of successful projects and case studies."
        className="mt-20"
      />

      {/* Portfolio Grid */}
      <Section className="bg-background">
        <div className="container">
          <SectionHeader
            title="Featured Projects"
            subtitle="Portfolio"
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
              All Projects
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

          {/* Portfolio Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            layout
          >
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <Link href={`/portfolio/${item.id}`}>
                  <a>
                    <PortfolioCard
                      image={item.image}
                      title={item.title}
                      category={item.category}
                      description={item.description}
                      tags={item.tags}
                    />
                  </a>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* CTA Section */}
      <CTASection
        title="Interested in Working Together?"
        description="Let's discuss how we can help bring your project to life."
        primaryCTA={{ label: 'Start a Project', href: '/contact' }}
        secondaryCTA={{ label: 'Learn About Our Services', href: '/services' }}
        className="my-24"
      />

      <Footer />
    </div>
  );
}
