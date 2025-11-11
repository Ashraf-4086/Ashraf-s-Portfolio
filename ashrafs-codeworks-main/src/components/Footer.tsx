import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/30 border-t border-border/50">
      <div className="section-container py-12">
        <div className="max-w-4xl mx-auto">
          {/* Footer Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            {/* Name/Logo */}
            <motion.h3
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold text-gradient mb-4 cursor-pointer"
              onClick={scrollToTop}
            >
              Syed Ashraf Ali
            </motion.h3>

            {/* Tagline */}
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Building innovative solutions with modern technologies. 
              Always learning, always growing.
            </p>

            {/* Navigation Links */}
            <div className="flex flex-wrap justify-center gap-6 mb-8">
              {[
                { name: 'About', href: '#about' },
                { name: 'Skills', href: '#skills' },
                { name: 'Services', href: '#services' },
                { name: 'Portfolio', href: '#portfolio' },
                { name: 'Contact', href: '#contact' }
              ].map((link, index) => (
                <motion.button
                  key={index}
                  whileHover={{ y: -2 }}
                  onClick={() => document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-muted-foreground hover:text-primary transition-colors duration-200 text-sm"
                >
                  {link.name}
                </motion.button>
              ))}
            </div>

            {/* Divider */}
            <div className="w-full h-px bg-border/50 mb-6"></div>

            {/* Copyright and Back to Top */}
            <div className="flex flex-col sm:flex-row items-center justify-between">
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-sm text-muted-foreground flex items-center mb-4 sm:mb-0"
              >
                © {currentYear} Syed Ashraf Ali. Made with
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                  className="mx-1 text-red-500"
                >
                  <Heart className="h-4 w-4 fill-current" />
                </motion.span>
                and React
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={scrollToTop}
                  className="hover:text-primary"
                >
                  <ArrowUp className="h-4 w-4 mr-2" />
                  Back to Top
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;