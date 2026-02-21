import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ChevronRight, ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Hero } from '@/components/design-system/Hero';
import { Section, SectionHeader, CTASection, ProcessSection, StatsSection } from '@/components/design-system/Sections';
import { ServiceCard, PortfolioCard, TestimonialCard, PremiumCard } from '@/components/design-system/PremiumCard';
import { services, portfolioItems, testimonials, processSteps, faqItems, stats } from '@/data/content';

/**
 * Home Page
 * 
 * Design Philosophy: Modern Minimalism with Organic Warmth
 * - Premium hero section with clear CTAs
 * - Services grid showcasing expertise
 * - Portfolio teaser with featured case studies
 * - Process section explaining workflow
 * - Testimonials slider
 * - FAQ section
 * - Strong CTA band
 */

export default function Home() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const heroVariants = {
    container: {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: 0.2,
          delayChildren: 0.1,
        },
      },
    },
    item: {
      hidden: { opacity: 0, y: 20 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8 },
      },
    },
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <Hero
        headline="Premium Software Delivery for Growth-Focused Brands"
        subheadline="Digital Excellence"
        description="Transform your ideas into powerful digital solutions. We build scalable, beautiful applications that drive business growth."
        primaryCTA={{ label: 'Book a Call', href: '/contact' }}
        secondaryCTA={{ label: 'View Portfolio', href: '/portfolio' }}
        className="mt-20"
      />

      {/* Services Section */}
      <Section className="bg-background" id="services">
        <div className="container">
          <SectionHeader
            title="Our Services"
            subtitle="What We Offer"
            description="Comprehensive digital solutions tailored to your business needs"
            centered
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <ServiceCard
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  features={service.features}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Stats Section */}
      <StatsSection
        stats={stats}
        title="By The Numbers"
      />

      {/* Portfolio Teaser Section */}
      <Section className="bg-card/30" id="portfolio">
        <div className="container">
          <SectionHeader
            title="Featured Projects"
            subtitle="Portfolio"
            description="Showcasing our best work and client success stories"
            centered
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {portfolioItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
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
          </div>
          <div className="text-center">
            <Link href="/portfolio">
              <a className="btn-outline px-8 py-3 inline-flex items-center gap-2">
                View All Projects <ArrowRight className="w-4 h-4" />
              </a>
            </Link>
          </div>
        </div>
      </Section>

      {/* Process Section */}
      <ProcessSection
        steps={processSteps}
        title="Our Process"
        description="A systematic approach to delivering exceptional results"
      />

      {/* Testimonials Section */}
      <Section className="bg-background" id="testimonials">
        <div className="container">
          <SectionHeader
            title="What Our Clients Say"
            subtitle="Testimonials"
            description="Real feedback from brands we've worked with"
            centered
          />
          <div className="max-w-4xl mx-auto">
            <motion.div
              key={currentTestimonial}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <TestimonialCard {...testimonials[currentTestimonial]} />
            </motion.div>
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentTestimonial(idx)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    idx === currentTestimonial
                      ? 'bg-accent w-8'
                      : 'bg-muted hover:bg-muted/80'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ Section */}
      <Section className="bg-card/30" id="faq">
        <div className="container">
          <SectionHeader
            title="Frequently Asked Questions"
            subtitle="FAQ"
            description="Common questions about our services and process"
            centered
          />
          <div className="max-w-3xl mx-auto space-y-4">
            {faqItems.map((item, idx) => (
              <motion.div
                key={idx}
                className="border border-border rounded-2xl overflow-hidden"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                viewport={{ once: true }}
              >
                <button
                  onClick={() =>
                    setExpandedFaq(expandedFaq === idx ? null : idx)
                  }
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-muted/50 transition-colors text-left"
                >
                  <span className="font-semibold text-foreground">
                    {item.question}
                  </span>
                  <motion.div
                    animate={{ rotate: expandedFaq === idx ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronRight className="w-5 h-5 text-accent" />
                  </motion.div>
                </button>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{
                    height: expandedFaq === idx ? 'auto' : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 py-4 border-t border-border bg-muted/20 text-foreground/70">
                    {item.answer}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Strong CTA Band */}
      <CTASection
        title="Ready to Transform Your Ideas?"
        description="Let's discuss how we can help you achieve your business goals with cutting-edge technology and strategic thinking."
        primaryCTA={{ label: 'Get a Quote', href: '/contact' }}
        secondaryCTA={{ label: 'Schedule a Call', href: '/contact' }}
        className="my-24"
      />

      <Footer />
    </div>
  );
}
