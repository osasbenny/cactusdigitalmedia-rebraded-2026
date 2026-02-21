import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';

/**
 * Not Found (404) Page
 */

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="container text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-7xl md:text-8xl font-bold text-accent mb-4">404</h1>
          <h2 className="text-display-md mb-4">Page Not Found</h2>
          <p className="text-body-lg text-foreground/70 max-w-md mx-auto mb-8">
            The page you're looking for doesn't exist or has been moved. Let's get you back on track.
          </p>
          <Link href="/">
            <a className="inline-flex items-center gap-2 bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-4 rounded-2xl font-medium transition-all">
              Back to Home <ArrowRight className="w-4 h-4" />
            </a>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
