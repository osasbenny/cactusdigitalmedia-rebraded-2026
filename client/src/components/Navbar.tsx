import { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link } from 'wouter';

/**
 * Navbar Component
 * 
 * Design Philosophy: Modern Minimalism with Organic Warmth
 * - Sticky positioning for persistent navigation
 * - Logo with three bars + wordmark
 * - Smooth transitions and hover effects
 * - Mobile-responsive menu
 */

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Services', href: '/services' },
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'About', href: '/about' },
    { label: 'Insights', href: '/insights' },
    { label: 'Contact', href: '/contact' },
  ];

  const menuVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/">
          <a className="flex items-center gap-3 group">
            <div className="flex flex-col gap-1.5">
              <div className="w-6 h-0.5 bg-accent group-hover:bg-accent/80 transition-colors" />
              <div className="w-6 h-0.5 bg-accent group-hover:bg-accent/80 transition-colors" />
              <div className="w-6 h-0.5 bg-accent group-hover:bg-accent/80 transition-colors" />
            </div>
            <span className="text-lg font-bold text-foreground group-hover:text-accent transition-colors">
              Cactus
            </span>
          </a>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <a className="text-sm font-medium text-foreground/80 hover:text-accent transition-colors duration-300 relative group">
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
              </a>
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Link href="/contact">
            <a className="btn-primary px-6 py-2 text-sm">
              Get a Quote
            </a>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          className="md:hidden border-t border-border bg-background"
          variants={menuVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="container py-4 flex flex-col gap-4">
            {navItems.map((item) => (
              <motion.div key={item.href} variants={itemVariants}>
                <Link href={item.href}>
                  <a
                    className="block text-sm font-medium text-foreground/80 hover:text-accent transition-colors py-2"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </a>
                </Link>
              </motion.div>
            ))}
            <Link href="/contact">
              <a
                className="btn-primary px-6 py-2 text-sm text-center"
                onClick={() => setIsOpen(false)}
              >
                Get a Quote
              </a>
            </Link>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
