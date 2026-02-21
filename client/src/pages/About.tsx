import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Hero } from '@/components/design-system/Hero';
import { Section, SectionHeader, StatsSection, CTASection } from '@/components/design-system/Sections';
import { stats } from '@/data/content';

/**
 * About Page
 * 
 * Company information and team details
 */

export default function About() {
  const teamMembers = [
    {
      name: 'Alex Thompson',
      role: 'Founder & CEO',
      bio: 'Visionary leader with 15+ years in digital transformation.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
    },
    {
      name: 'Sarah Williams',
      role: 'CTO',
      bio: 'Technical expert specializing in scalable architecture.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop',
    },
    {
      name: 'Michael Chen',
      role: 'Head of Design',
      bio: 'Creative director focused on user-centered design.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop',
    },
    {
      name: 'Emma Rodriguez',
      role: 'VP of Operations',
      bio: 'Operations leader ensuring project success.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop',
    },
  ];

  const values = [
    {
      title: 'Excellence',
      description: 'We pursue excellence in every project, delivering solutions that exceed expectations.',
    },
    {
      title: 'Innovation',
      description: 'We stay at the forefront of technology, constantly exploring new possibilities.',
    },
    {
      title: 'Collaboration',
      description: 'We work closely with our clients, treating their success as our own.',
    },
    {
      title: 'Integrity',
      description: 'We operate with transparency and honesty in all our dealings.',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <Hero
        headline="About Cactus Digital Media"
        subheadline="Our Story"
        description="A team of passionate digital experts dedicated to transforming businesses through technology."
        className="mt-20"
      />

      {/* Mission Section */}
      <Section className="bg-background">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-display-md mb-6">Our Mission</h2>
              <p className="text-body-lg text-foreground/70 mb-4 leading-relaxed">
                We believe that great technology should be accessible to businesses of all sizes. Our mission is to empower growth-focused brands with innovative digital solutions that drive real business value.
              </p>
              <p className="text-body-lg text-foreground/70 leading-relaxed">
                Since our founding, we've worked with over 150 companies, helping them navigate digital transformation and achieve their goals through strategic technology partnerships.
              </p>
            </motion.div>
            <motion.div
              className="bg-gradient-to-br from-accent/20 to-accent/5 rounded-3xl p-12 border border-accent/20"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="text-center">
                <p className="text-5xl font-bold text-accent mb-2">150+</p>
                <p className="text-foreground/70">Projects Delivered</p>
                <div className="w-12 h-1 bg-accent rounded-full mx-auto mt-6" />
              </div>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* Stats Section */}
      <StatsSection stats={stats} />

      {/* Values Section */}
      <Section className="bg-card/30">
        <div className="container">
          <SectionHeader
            title="Our Values"
            subtitle="What Drives Us"
            description="The principles that guide our work and relationships"
            centered
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {values.map((value, idx) => (
              <motion.div
                key={idx}
                className="bg-card rounded-2xl p-8 border border-border"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <h3 className="text-heading-md mb-3 text-accent">{value.title}</h3>
                <p className="text-foreground/70">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Team Section */}
      <Section className="bg-background">
        <div className="container">
          <SectionHeader
            title="Meet Our Team"
            subtitle="Leadership"
            description="Experienced professionals dedicated to your success"
            centered
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, idx) => (
              <motion.div
                key={idx}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-2xl object-cover mx-auto mb-4"
                />
                <h3 className="text-heading-md mb-1">{member.name}</h3>
                <p className="text-sm text-accent font-semibold mb-2">{member.role}</p>
                <p className="text-sm text-foreground/70">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <CTASection
        title="Let's Work Together"
        description="Ready to partner with us on your next project?"
        primaryCTA={{ label: 'Get in Touch', href: '/contact' }}
        secondaryCTA={{ label: 'View Our Work', href: '/portfolio' }}
        className="my-24"
      />

      <Footer />
    </div>
  );
}
