import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Hero } from '@/components/design-system/Hero';
import { Section, SectionHeader, CTASection } from '@/components/design-system/Sections';
import { ServiceCard } from '@/components/design-system/PremiumCard';
import { services } from '@/data/content';

/**
 * Services Page
 * 
 * Detailed overview of all services offered
 */

export default function Services() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <Hero
        headline="Our Services"
        subheadline="What We Offer"
        description="Comprehensive digital solutions tailored to your business needs and growth objectives."
        className="mt-20"
      />

      {/* Services Grid */}
      <Section className="bg-background">
        <div className="container">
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

      {/* Service Details Section */}
      <Section className="bg-card/30">
        <div className="container">
          <SectionHeader
            title="Why Choose Our Services?"
            subtitle="Our Approach"
            description="We combine technical expertise with strategic thinking to deliver solutions that drive real business value."
            centered
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {[
              {
                title: 'Expert Team',
                description: 'Our team consists of experienced developers, designers, and strategists with proven track records.',
              },
              {
                title: 'Agile Methodology',
                description: 'We use agile practices to ensure flexibility, transparency, and continuous improvement throughout the project.',
              },
              {
                title: 'Quality Assurance',
                description: 'Rigorous testing and quality checks ensure your solution meets the highest standards.',
              },
              {
                title: 'Ongoing Support',
                description: 'We provide comprehensive support and maintenance to ensure your solution continues to perform optimally.',
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                className="bg-card rounded-2xl p-8 border border-border"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <h3 className="text-heading-md mb-3">{item.title}</h3>
                <p className="text-foreground/70">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <CTASection
        title="Ready to Get Started?"
        description="Let's discuss which services are right for your project and how we can help you succeed."
        primaryCTA={{ label: 'Schedule a Consultation', href: '/contact' }}
        secondaryCTA={{ label: 'View Portfolio', href: '/portfolio' }}
        className="my-24"
      />

      <Footer />
    </div>
  );
}
