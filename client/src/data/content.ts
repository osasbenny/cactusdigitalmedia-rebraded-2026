/**
 * Content Data for Cactus Digital Media
 * 
 * Centralized content management for services, portfolio, testimonials, and FAQ
 */

export const services = [
  {
    id: 'web-development',
    title: 'Web Development',
    description: 'Custom web applications built with modern technologies and best practices.',
    features: ['React & Next.js', 'TypeScript', 'Responsive Design', 'Performance Optimized'],
    icon: '🚀',
  },
  {
    id: 'mobile-apps',
    title: 'Mobile Apps',
    description: 'Native and cross-platform mobile applications for iOS and Android.',
    features: ['React Native', 'Flutter', 'App Store Ready', 'Push Notifications'],
    icon: '📱',
  },
  {
    id: 'ui-design',
    title: 'UI/UX Design',
    description: 'Beautiful, intuitive interfaces that users love to interact with.',
    features: ['Figma Design', 'Prototyping', 'User Research', 'Design Systems'],
    icon: '🎨',
  },
  {
    id: 'digital-strategy',
    title: 'Digital Strategy',
    description: 'Strategic consulting to align technology with business goals.',
    features: ['Market Analysis', 'Tech Stack Selection', 'Roadmapping', 'Growth Strategy'],
    icon: '📊',
  },
  {
    id: 'cloud-infrastructure',
    title: 'Cloud Infrastructure',
    description: 'Scalable, secure cloud solutions on AWS, Google Cloud, and Azure.',
    features: ['DevOps', 'CI/CD Pipeline', 'Monitoring & Analytics', 'Security'],
    icon: '☁️',
  },
  {
    id: 'consulting',
    title: 'Technical Consulting',
    description: 'Expert guidance on architecture, performance, and technical decisions.',
    features: ['Code Reviews', 'Architecture Design', 'Performance Tuning', 'Team Training'],
    icon: '💡',
  },
];

export const portfolioItems = [
  {
    id: 'fintech-platform',
    title: 'FinTech Platform',
    category: 'Web Application',
    description: 'A comprehensive financial management platform for small businesses.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    results: {
      metric1: '10K+',
      label1: 'Active Users',
      metric2: '$2M+',
      label2: 'Transactions',
      metric3: '99.9%',
      label3: 'Uptime',
    },
    scope: 'Full-stack development of a financial platform with real-time analytics, secure payment processing, and multi-user collaboration features.',
    timeline: '6 months',
    techStack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Redis', 'AWS'],
  },
  {
    id: 'ecommerce-platform',
    title: 'E-Commerce Platform',
    category: 'Mobile App',
    description: 'Mobile-first e-commerce platform with AR product preview.',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=600&fit=crop',
    tags: ['React Native', 'Firebase', 'Stripe', 'AR'],
    results: {
      metric1: '50K+',
      label1: 'Downloads',
      metric2: '4.8★',
      label2: 'App Rating',
      metric3: '35%',
      label3: 'Conversion',
    },
    scope: 'Native mobile app with augmented reality features, real-time inventory sync, and personalized recommendations.',
    timeline: '4 months',
    techStack: ['React Native', 'TypeScript', 'Firebase', 'ARKit', 'Redux'],
  },
  {
    id: 'saas-analytics',
    title: 'SaaS Analytics Dashboard',
    category: 'Web Application',
    description: 'Real-time analytics dashboard for data-driven decision making.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    tags: ['Next.js', 'D3.js', 'PostgreSQL', 'WebSocket'],
    results: {
      metric1: '500+',
      label1: 'Enterprise Clients',
      metric2: '99.99%',
      label2: 'Uptime',
      metric3: '2M+',
      label3: 'Data Points/Day',
    },
    scope: 'Enterprise-grade analytics platform with real-time data visualization, custom reports, and API integrations.',
    timeline: '8 months',
    techStack: ['Next.js', 'TypeScript', 'D3.js', 'PostgreSQL', 'WebSocket', 'AWS'],
  },
];

export const testimonials = [
  {
    content: 'Cactus Digital Media transformed our vision into reality. Their team is professional, responsive, and truly understands business goals.',
    author: 'Sarah Johnson',
    role: 'CEO',
    company: 'TechStartup Inc',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
  },
  {
    content: 'The quality of work and attention to detail is exceptional. They delivered on time and exceeded our expectations.',
    author: 'Michael Chen',
    role: 'Product Manager',
    company: 'Digital Innovations',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
  },
  {
    content: 'Working with Cactus was a game-changer for our business. They provided strategic guidance and technical excellence.',
    author: 'Emma Rodriguez',
    role: 'Founder',
    company: 'GrowthLabs',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
  },
  {
    content: 'Their team is knowledgeable, collaborative, and genuinely invested in our success. Highly recommended!',
    author: 'David Park',
    role: 'CTO',
    company: 'CloudTech Solutions',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
  },
];

export const processSteps = [
  {
    number: 1,
    title: 'Discovery',
    description: 'We understand your goals, challenges, and vision through in-depth consultation.',
    icon: '🔍',
  },
  {
    number: 2,
    title: 'Design',
    description: 'We create detailed designs and prototypes for your approval and feedback.',
    icon: '🎨',
  },
  {
    number: 3,
    title: 'Build',
    description: 'Our team develops your solution with clean, scalable, and maintainable code.',
    icon: '🔨',
  },
  {
    number: 4,
    title: 'Launch',
    description: 'We deploy your solution and ensure a smooth transition to production.',
    icon: '🚀',
  },
  {
    number: 5,
    title: 'Support',
    description: 'We provide ongoing support, maintenance, and optimization for your success.',
    icon: '🛡️',
  },
];

export const faqItems = [
  {
    question: 'How long does a typical project take?',
    answer: 'Project timelines vary based on scope and complexity. Small projects typically take 4-8 weeks, while larger applications may take 3-6 months. We provide detailed timelines during the discovery phase.',
  },
  {
    question: 'What technologies do you use?',
    answer: 'We specialize in modern web technologies including React, Next.js, Node.js, TypeScript, and cloud platforms like AWS. We choose the best tech stack for each project based on requirements.',
  },
  {
    question: 'Do you provide ongoing support?',
    answer: 'Yes, we offer comprehensive support packages including maintenance, bug fixes, feature enhancements, and performance optimization after launch.',
  },
  {
    question: 'How do you handle project communication?',
    answer: 'We maintain transparent communication through regular updates, weekly meetings, and a dedicated project manager. You\'ll have visibility into progress at every stage.',
  },
  {
    question: 'What is your development process?',
    answer: 'We follow an agile methodology with two-week sprints, daily standups, and regular demos. This ensures flexibility and continuous alignment with your goals.',
  },
  {
    question: 'Can you work with existing codebases?',
    answer: 'Absolutely. We can audit, refactor, and enhance existing applications. We specialize in modernizing legacy systems and improving performance.',
  },
];

export const stats = [
  { value: '150+', label: 'Projects Completed' },
  { value: '50+', label: 'Team Members' },
  { value: '10+', label: 'Years Experience' },
  { value: '98%', label: 'Client Satisfaction' },
];

export const blogPosts = [
  {
    id: 'nextjs-performance',
    title: 'Optimizing Next.js Applications for Maximum Performance',
    excerpt: 'Learn advanced techniques to optimize your Next.js applications and achieve Lighthouse scores above 90.',
    date: '2024-02-15',
    author: 'Alex Thompson',
    category: 'Performance',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop',
    content: 'Full article content here...',
  },
  {
    id: 'react-patterns',
    title: 'Advanced React Patterns for Scalable Applications',
    excerpt: 'Explore design patterns and best practices for building large-scale React applications.',
    date: '2024-02-10',
    author: 'Sarah Williams',
    category: 'Development',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop',
    content: 'Full article content here...',
  },
  {
    id: 'web-security',
    title: 'Web Security Best Practices in 2024',
    excerpt: 'Essential security practices to protect your web applications from common vulnerabilities.',
    date: '2024-02-05',
    author: 'Michael Chen',
    category: 'Security',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop',
    content: 'Full article content here...',
  },
];
