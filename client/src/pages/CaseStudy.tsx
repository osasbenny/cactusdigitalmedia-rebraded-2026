import { useParams } from 'wouter';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Section, SectionHeader, CTASection, StatsSection } from '@/components/design-system/Sections';
import { PremiumCard } from '@/components/design-system/PremiumCard';
import { portfolioItems } from '@/data/content';

/**
 * Case Study Page
 * 
 * Individual case study with detailed information
 */

export default function CaseStudy() {
  const { id } = useParams();
  const project = portfolioItems.find((item) => item.id === id);

  if (!project) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Navbar />
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Link href="/portfolio">
            <a className="btn-primary px-6 py-3">Back to Portfolio</a>
          </Link>
        </div>
      </div>
    );
  }

  const currentIndex = portfolioItems.findIndex((item) => item.id === id);
  const nextProject = portfolioItems[(currentIndex + 1) % portfolioItems.length];
  const prevProject =
    portfolioItems[(currentIndex - 1 + portfolioItems.length) % portfolioItems.length];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section with Image */}
      <motion.section
        className="relative min-h-96 md:min-h-screen pt-32 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <img
          src={project.image}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
        <div className="container relative z-10 flex flex-col justify-end h-full pb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-sm font-semibold text-accent uppercase tracking-widest mb-4">
              {project.category}
            </p>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">{project.title}</h1>
            <p className="text-xl text-foreground/80 max-w-2xl">{project.description}</p>
          </motion.div>
        </div>
      </motion.section>

      {/* Overview Section */}
      <Section className="bg-background">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <motion.div
              className="bg-card rounded-2xl p-8 border border-border"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <p className="text-sm text-foreground/60 mb-2">Timeline</p>
              <p className="text-2xl font-bold text-accent">{project.timeline}</p>
            </motion.div>
            <motion.div
              className="bg-card rounded-2xl p-8 border border-border"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <p className="text-sm text-foreground/60 mb-2">Category</p>
              <p className="text-2xl font-bold text-accent">{project.category}</p>
            </motion.div>
            <motion.div
              className="bg-card rounded-2xl p-8 border border-border"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <p className="text-sm text-foreground/60 mb-2">Tech Stack</p>
              <p className="text-lg font-bold text-accent">{project.techStack.length} Technologies</p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-heading-lg mb-4">Project Scope</h2>
              <p className="text-foreground/70 leading-relaxed">{project.scope}</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-heading-lg mb-4">Technology Stack</h2>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* Results Section */}
      <StatsSection
        stats={[
          { value: project.results.metric1, label: project.results.label1 },
          { value: project.results.metric2, label: project.results.label2 },
          { value: project.results.metric3, label: project.results.label3 },
        ]}
        title="Project Results"
      />

      {/* Navigation */}
      <Section className="bg-card/30">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {prevProject && (
              <Link href={`/portfolio/${prevProject.id}`}>
                <a className="group">
                  <motion.div
                    className="bg-card rounded-2xl p-8 border border-border hover:border-accent/50 transition-colors"
                    whileHover={{ x: -4 }}
                  >
                    <div className="flex items-center gap-2 text-accent mb-4">
                      <ArrowLeft className="w-4 h-4" />
                      <span className="text-sm font-semibold">Previous Project</span>
                    </div>
                    <h3 className="text-heading-md group-hover:text-accent transition-colors">
                      {prevProject.title}
                    </h3>
                  </motion.div>
                </a>
              </Link>
            )}
            {nextProject && (
              <Link href={`/portfolio/${nextProject.id}`}>
                <a className="group">
                  <motion.div
                    className="bg-card rounded-2xl p-8 border border-border hover:border-accent/50 transition-colors text-right"
                    whileHover={{ x: 4 }}
                  >
                    <div className="flex items-center justify-end gap-2 text-accent mb-4">
                      <span className="text-sm font-semibold">Next Project</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                    <h3 className="text-heading-md group-hover:text-accent transition-colors">
                      {nextProject.title}
                    </h3>
                  </motion.div>
                </a>
              </Link>
            )}
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <CTASection
        title="Ready to Start Your Project?"
        description="Let's discuss how we can help you achieve similar results."
        primaryCTA={{ label: 'Get in Touch', href: '/contact' }}
        secondaryCTA={{ label: 'View More Projects', href: '/portfolio' }}
        className="my-24"
      />

      <Footer />
    </div>
  );
}
