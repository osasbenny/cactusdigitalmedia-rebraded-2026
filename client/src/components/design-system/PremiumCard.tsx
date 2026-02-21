import { ReactNode } from 'react';
import { motion } from 'framer-motion';

/**
 * PremiumCard Component
 * 
 * Design Philosophy: Modern Minimalism with Organic Warmth
 * - 2xl rounded corners (24px)
 * - Subtle shadow and border
 * - Smooth hover animation with scale and shadow
 * - Gradient overlay for depth
 */

interface PremiumCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  gradient?: boolean;
  onClick?: () => void;
}

export function PremiumCard({
  children,
  className = '',
  hover = true,
  gradient = false,
  onClick,
}: PremiumCardProps) {
  return (
    <motion.div
      className={`
        card-base
        ${hover ? 'card-hover' : ''}
        ${gradient ? 'bg-gradient-to-br from-card to-card/50' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      whileHover={hover ? { scale: 1.02, y: -4 } : undefined}
      whileTap={onClick ? { scale: 0.98 } : undefined}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}

interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  features?: string[];
  onClick?: () => void;
}

export function ServiceCard({
  icon,
  title,
  description,
  features,
  onClick,
}: ServiceCardProps) {
  return (
    <PremiumCard hover onClick={onClick} className="p-8 flex flex-col gap-4">
      <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
        {icon}
      </div>
      <div>
        <h3 className="text-heading-md mb-2">{title}</h3>
        <p className="text-body-md text-foreground/70">{description}</p>
      </div>
      {features && (
        <ul className="space-y-2 mt-4 pt-4 border-t border-border">
          {features.map((feature, idx) => (
            <li key={idx} className="flex gap-2 text-sm text-foreground/60">
              <span className="text-accent">•</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      )}
    </PremiumCard>
  );
}

interface PortfolioCardProps {
  image: string;
  title: string;
  category: string;
  description: string;
  tags?: string[];
  onClick?: () => void;
}

export function PortfolioCard({
  image,
  title,
  category,
  description,
  tags,
  onClick,
}: PortfolioCardProps) {
  return (
    <PremiumCard hover onClick={onClick} className="overflow-hidden">
      <div className="relative h-48 md:h-56 overflow-hidden bg-muted">
        <motion.img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
      </div>
      <div className="p-6 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-accent uppercase tracking-wider">
            {category}
          </span>
          {tags && tags.length > 0 && (
            <span className="text-xs text-foreground/60">{tags.length} tech</span>
          )}
        </div>
        <h3 className="text-heading-md">{title}</h3>
        <p className="text-body-md text-foreground/70">{description}</p>
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 text-xs rounded-full bg-accent/10 text-accent"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </PremiumCard>
  );
}

interface TestimonialCardProps {
  content: string;
  author: string;
  role: string;
  company: string;
  image?: string;
}

export function TestimonialCard({
  content,
  author,
  role,
  company,
  image,
}: TestimonialCardProps) {
  return (
    <PremiumCard className="p-8 flex flex-col gap-6">
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <span key={i} className="text-accent text-lg">
            ★
          </span>
        ))}
      </div>
      <p className="text-body-lg italic text-foreground/80">"{content}"</p>
      <div className="flex gap-4 items-center pt-4 border-t border-border">
        {image && (
          <img
            src={image}
            alt={author}
            className="w-12 h-12 rounded-full object-cover"
          />
        )}
        <div>
          <p className="font-semibold text-foreground">{author}</p>
          <p className="text-sm text-foreground/60">
            {role} at {company}
          </p>
        </div>
      </div>
    </PremiumCard>
  );
}
