import { motion } from 'motion/react';
import { Mail, Linkedin, Twitter, Github, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 bg-gray-900 overflow-hidden relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="z-10"
        >
          <h2 className="text-5xl md:text-7xl font-display font-bold text-white mb-8 leading-[0.95]">
            Let's build something <span className="text-blue-500">extraordinary</span> together.
          </h2>
          <p className="text-xl text-gray-400 mb-12 leading-relaxed">
            I'm currently open to new projects and collaborations. Whether you have a specific idea or just want to say hi, feel free to reach out.
          </p>
          
          <div className="flex flex-wrap gap-6 mb-12">
            <motion.a
              whileHover={{ scale: 1.1 }}
              href="mailto:homoloy422@gmail.com"
              className="w-14 h-14 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-blue-600 transition-colors border border-gray-700"
            >
              <Mail size={24} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1 }}
              href="https://www.linkedin.com/in/homoloyturung/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-blue-600 transition-colors border border-gray-700"
            >
              <Linkedin size={24} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1 }}
              href="#"
              className="w-14 h-14 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-blue-600 transition-colors border border-gray-700"
            >
              <Twitter size={24} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1 }}
              href="#"
              className="w-14 h-14 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-blue-600 transition-colors border border-gray-700"
            >
              <Github size={24} />
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gray-800 p-8 md:p-12 rounded-3xl border border-gray-700 shadow-2xl z-10"
        >
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">Full Name</label>
                <input
                  type="text"
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">Email Address</label>
                <input
                  type="email"
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Subject</label>
              <input
                type="text"
                className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                placeholder="Project Inquiry"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Message</label>
              <textarea
                rows={4}
                className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors resize-none"
                placeholder="Tell me about your project..."
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-500 transition-colors shadow-lg shadow-blue-900/20"
            >
              Send Message
              <Send size={20} />
            </motion.button>
          </form>
        </motion.div>
      </div>
      
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.1),transparent_50%)] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_bottom_left,rgba(37,99,235,0.05),transparent_50%)] pointer-events-none"></div>
    </section>
  );
}
