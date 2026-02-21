import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';

/**
 * Section Components
 * 
 * Design Philosophy: Modern Minimalism with Organic Warmth
 * - Consistent spacing and typography
 * - Smooth animations and transitions
 * - Responsive design
 */

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export function Section({ children, className = '', id }: SectionProps) {
  return (
    <section id={id} className={`section-padding ${className}`}>
      {children}
    </section>
  );
}

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  description?: string;
  centered?: boolean;
}

export function SectionHeader({
  title,
  subtitle,
  description,
  centered = true,
}: SectionHeaderProps) {
  return (
    <motion.div
      className={`mb-12 md:mb-16 ${centered ? 'text-center' : ''}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      {subtitle && (
        <p className="text-sm font-semibold text-accent uppercase tracking-widest mb-3">
          {subtitle}
        </p>
      )}
      <h2 className="text-display-md mb-4">{title}</h2>
      {description && (
        <p className="text-body-lg text-foreground/70 max-w-2xl mx-auto">
          {description}
        </p>
      )}
    </motion.div>
  );
}

interface CTASectionProps {
  title: string;
  description?: string;
  primaryCTA?: { label: string; href: string };
  secondaryCTA?: { label: string; href: string };
  className?: string;
}

export function CTASection({
  title,
  description,
  primaryCTA,
  secondaryCTA,
  className = '',
}: CTASectionProps) {
  return (
    <Section className={`bg-gradient-to-r from-accent/5 to-accent/10 border border-accent/20 rounded-3xl ${className}`}>
      <div className="container max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-display-md mb-4">{title}</h2>
          {description && (
            <p className="text-body-lg text-foreground/70 mb-8">{description}</p>
          )}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {primaryCTA && (
              <Link href={primaryCTA.href}>
                <a className="btn-primary px-8 py-3">
                  {primaryCTA.label}
                </a>
              </Link>
            )}
            {secondaryCTA && (
              <Link href={secondaryCTA.href}>
                <a className="btn-outline px-8 py-3">
                  {secondaryCTA.label}
                </a>
              </Link>
            )}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

interface ProcessStep {
  number: number;
  title: string;
  description: string;
  icon?: ReactNode;
}

interface ProcessSectionProps {
  steps: ProcessStep[];
  title?: string;
  description?: string;
}

export function ProcessSection({
  steps,
  title = 'Our Process',
  description = 'A systematic approach to delivering exceptional results',
}: ProcessSectionProps) {
  return (
    <Section className="bg-card/50">
      <div className="container">
        <SectionHeader
          title={title}
          description={description}
          centered
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-4">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              className="relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              {/* Connector line */}
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-1/2 w-full h-0.5 bg-gradient-to-r from-accent/50 to-transparent" />
              )}
              
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/20 flex items-center justify-center mb-4 group hover:border-accent/40 transition-colors">
                  {step.icon ? (
                    <div className="text-accent text-3xl">{step.icon}</div>
                  ) : (
                    <span className="text-3xl font-bold text-accent">{step.number}</span>
                  )}
                </div>
                <h3 className="text-heading-md mb-2">{step.title}</h3>
                <p className="text-body-md text-foreground/70">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

interface StatsProps {
  stats: Array<{ value: string; label: string }>;
  title?: string;
}

export function StatsSection({ stats, title }: StatsProps) {
  return (
    <Section className="bg-accent/5 border-y border-accent/20">
      <div className="container">
        {title && (
          <h2 className="text-display-md text-center mb-12">{title}</h2>
        )}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              className="text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <p className="text-3xl md:text-4xl font-bold text-accent mb-2">
                {stat.value}
              </p>
              <p className="text-sm text-foreground/70">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
