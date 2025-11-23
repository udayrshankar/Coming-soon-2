import { motion } from 'motion/react';

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="py-12 px-6 text-center"
    >
      <div className="max-w-4xl mx-auto">
        {/* Links */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-4 text-[#666]">
          <motion.a
            href="#"
            whileHover={{ color: '#1a1a1a', scale: 1.05 }}
            transition={{ duration: 0.2 }}
            className="transition-colors"
          >
            Webflow Templates
          </motion.a>
          <span className="text-[#ccc]">·</span>
          <motion.a
            href="#"
            whileHover={{ color: '#1a1a1a', scale: 1.05 }}
            transition={{ duration: 0.2 }}
            className="transition-colors"
          >
            Framer Templates
          </motion.a>
          <span className="text-[#ccc]">·</span>
          <motion.a
            href="#"
            whileHover={{ color: '#1a1a1a', scale: 1.05 }}
            transition={{ duration: 0.2 }}
            className="transition-colors"
          >
            Temlis.com
          </motion.a>
        </div>

        {/* Copyright */}
        <div className="text-[#999]">
          © 2025 Soonix by{' '}
          <motion.a
            href="#"
            whileHover={{ color: '#1a1a1a' }}
            transition={{ duration: 0.2 }}
            className="text-[#1a1a1a] transition-colors"
          >
            Temlis
          </motion.a>
        </div>
      </div>
    </motion.footer>
  );
}
