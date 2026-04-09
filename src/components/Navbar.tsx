import { motion, useScroll, useTransform } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Work', href: '#work' },
    { name: 'Resume', href: 'https://drive.google.com/file/d/1VPUR1tqxYlRN-_jNRK5jtbHyxOdnAW_D/view' },
  ];

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 w-[85%] max-w-3xl z-50">
      <nav className="bg-white rounded-full shadow-2xl border border-gray-200 px-4 py-2 md:px-6 md:py-3 flex items-center justify-between">
        <motion.a
          href="#"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center"
        >
          <div className="w-10 h-10 md:w-12 md:h-12 overflow-hidden">
            <img 
              src="/logo.png" 
              alt="Logo" 
              className="w-full h-full object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://subtle-white-cqiqqxwkke.edgeone.app/avatar%2044.png';
              }}
            />
          </div>
        </motion.a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              {link.name}
            </motion.a>
          ))}
          <motion.a
            href="https://www.linkedin.com/in/homoloyturung/"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-blue-600 text-white rounded-2xl text-sm font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
          >
            Connect
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-gray-900 p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 w-full mt-4 bg-white rounded-3xl border border-gray-200 p-6 flex flex-col gap-6 shadow-2xl"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-gray-600 hover:text-gray-900"
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://www.linkedin.com/in/homoloyturung/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="w-full py-4 bg-blue-600 text-white rounded-2xl text-center font-bold"
          >
            Connect
          </a>
        </motion.div>
      )}
    </div>
  );
}
