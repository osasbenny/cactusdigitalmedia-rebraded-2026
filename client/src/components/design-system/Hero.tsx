import { ReactNode } from 'react';
import { motion, easeOut } from 'framer-motion';
import { Link } from 'wouter';

/**
 * Hero Component
 * 
 * Design Philosophy: Modern Minimalism with Organic Warmth
 * - Large, impactful headline
 * - Subtle background with organic elements
 * - Clear CTA buttons
 * - Smooth entrance animations
 */

interface HeroProps {
  headline: string;
  subheadline?: string;
  description?: string;
  primaryCTA?: { label: string; href: string };
  secondaryCTA?: { label: string; href: string };
  backgroundImage?: string;
  children?: ReactNode;
  className?: string;
}

export function Hero({
  headline,
  subheadline,
  description,
  primaryCTA,
  secondaryCTA,
  backgroundImage,
  children,
  className = '',
}: HeroProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section
      className={`relative min-h-screen pt-32 pb-16 md:pb-24 flex items-center overflow-hidden ${className}`}
      style={
        backgroundImage
          ? {
              backgroundImage: `url(${backgroundImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }
          : {}
      }
    >
      {/* Background overlay */}
      {backgroundImage && (
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
      )}

      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10" />

      {/* Content */}
      <div className="container relative z-10">
        <motion.div
          className="max-w-4xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {subheadline && (
            <motion.p
              className="text-sm font-semibold text-accent uppercase tracking-widest mb-4"
              variants={itemVariants}
            >
              {subheadline}
            </motion.p>
          )}

          <motion.h1
            className="text-5xl md:text-7xl font-bold leading-tight mb-6"
            variants={itemVariants}
          >
            {headline}
          </motion.h1>

          {description && (
            <motion.p
              className="text-xl md:text-2xl text-foreground/80 leading-relaxed mb-8 max-w-2xl"
              variants={itemVariants}
            >
              {description}
            </motion.p>
          )}

          {(primaryCTA || secondaryCTA) && (
            <motion.div
              className="flex flex-col sm:flex-row gap-4 mb-12"
              variants={itemVariants}
            >
              {primaryCTA && (
                <Link href={primaryCTA.href}>
                  <a className="btn-primary px-8 py-4 text-lg">
                    {primaryCTA.label}
                  </a>
                </Link>
              )}
              {secondaryCTA && (
                <Link href={secondaryCTA.href}>
                  <a className="btn-outline px-8 py-4 text-lg">
                    {secondaryCTA.label}
                  </a>
                </Link>
              )}
            </motion.div>
          )}

          {children && (
            <motion.div variants={itemVariants}>
              {children}
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-accent/40 rounded-full flex justify-center">
          <motion.div
            className="w-1 h-2 bg-accent rounded-full mt-2"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}

interface HeroGridProps {
  headline: string;
  description?: string;
  gridItems: Array<{
    title: string;
    description: string;
    icon?: ReactNode;
  }>;
  primaryCTA?: { label: string; href: string };
  secondaryCTA?: { label: string; href: string };
}

export function HeroWithGrid({
  headline,
  description,
  gridItems,
  primaryCTA,
  secondaryCTA,
}: HeroGridProps) {
  return (
    <section className="pt-32 pb-16 md:pb-24">
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-display-lg mb-6">{headline}</h1>
          {description && (
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto mb-8">
              {description}
            </p>
          )}
          {(primaryCTA || secondaryCTA) && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {primaryCTA && (
                <Link href={primaryCTA.href}>
                  <a className="btn-primary px-8 py-4">
                    {primaryCTA.label}
                  </a>
                </Link>
              )}
              {secondaryCTA && (
                <Link href={secondaryCTA.href}>
                  <a className="btn-outline px-8 py-4">
                    {secondaryCTA.label}
                  </a>
                </Link>
              )}
            </div>
          )}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {gridItems.map((item, idx) => (
            <motion.div
              key={idx}
              className="bg-card rounded-2xl p-8 border border-border text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
            >
              {item.icon && (
                <div className="text-4xl mb-4 text-accent">{item.icon}</div>
              )}
              <h3 className="text-heading-md mb-2">{item.title}</h3>
              <p className="text-foreground/70">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
