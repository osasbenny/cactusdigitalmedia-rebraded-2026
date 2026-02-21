import { Link } from 'wouter';
import { Mail, Phone, MapPin, Linkedin, Twitter } from 'lucide-react';

/**
 * Footer Component
 * 
 * Design Philosophy: Modern Minimalism with Organic Warmth
 * - Clean layout with organized sections
 * - Company info and contact details
 * - Social links and navigation
 */

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Services',
      links: [
        { label: 'Web Development', href: '/services' },
        { label: 'Mobile Apps', href: '/services' },
        { label: 'Digital Strategy', href: '/services' },
        { label: 'Consulting', href: '/services' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '/about' },
        { label: 'Portfolio', href: '/portfolio' },
        { label: 'Insights', href: '/insights' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'Blog', href: '/insights' },
        { label: 'Case Studies', href: '/portfolio' },
        { label: 'Documentation', href: '#' },
        { label: 'FAQ', href: '/#faq' },
      ],
    },
  ];

  return (
    <footer className="bg-card border-t border-border mt-24">
      <div className="container py-16 md:py-24">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-12 mb-16">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <Link href="/">
              <a className="flex items-center gap-3 mb-6 group">
                <div className="flex flex-col gap-1.5">
                  <div className="w-6 h-0.5 bg-accent group-hover:bg-accent/80 transition-colors" />
                  <div className="w-6 h-0.5 bg-accent group-hover:bg-accent/80 transition-colors" />
                  <div className="w-6 h-0.5 bg-accent group-hover:bg-accent/80 transition-colors" />
                </div>
                <span className="text-lg font-bold text-foreground">Cactus</span>
              </a>
            </Link>
            <p className="text-foreground/70 text-sm leading-relaxed mb-6">
              Premium software delivery for growth-focused brands. We transform ideas into powerful digital solutions.
            </p>
            <div className="flex gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-muted hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-muted hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links Sections */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="text-sm font-semibold text-foreground mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>
                      <a className="text-sm text-foreground/70 hover:text-accent transition-colors">
                        {link.label}
                      </a>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8 border-t border-border">
          <div className="flex gap-3">
            <Mail className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs text-foreground/60 mb-1">Email</p>
              <a href="mailto:hello@cactusdigital.com" className="text-sm text-foreground hover:text-accent transition-colors">
                hello@cactusdigital.com
              </a>
            </div>
          </div>
          <div className="flex gap-3">
            <Phone className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs text-foreground/60 mb-1">Phone</p>
              <a href="tel:+1234567890" className="text-sm text-foreground hover:text-accent transition-colors">
                +1 (234) 567-890
              </a>
            </div>
          </div>
          <div className="flex gap-3">
            <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs text-foreground/60 mb-1">Location</p>
              <p className="text-sm text-foreground">
                San Francisco, CA
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-border text-sm text-foreground/60">
          <p>&copy; {currentYear} Cactus Digital Media. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-accent transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
