import { motion } from 'motion/react';
import { User, Code, Palette, Zap } from 'lucide-react';

export default function About() {
  const skills = [
    { icon: <User size={24} />, title: 'User Research', desc: 'Deep diving into user behaviors and needs to inform design decisions.' },
    { icon: <Palette size={24} />, title: 'Visual Design', desc: 'Crafting beautiful, accessible interfaces that align with brand identity.' },
    { icon: <Zap size={24} />, title: 'Prototyping', desc: 'Building interactive prototypes to test and validate ideas quickly.' },
    { icon: <Code size={24} />, title: 'Design Systems', desc: 'Creating scalable, consistent design languages for complex products.' },
  ];

  return (
    <section id="about" className="py-32 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-8 leading-tight">
              I believe in design that <span className="text-blue-600 italic">solves problems</span> and delights users.
            </h2>
            <p className="text-lg text-gray-600 mb-12 leading-relaxed">
              With over 8 years of experience in the industry, I've worked with startups and Fortune 500 companies to create digital products that make an impact. My approach is rooted in empathy, data, and continuous iteration.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {skills.map((skill, i) => (
                <motion.div
                  key={skill.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:border-blue-200 transition-colors"
                >
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm mb-4 border border-gray-100">
                    {skill.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{skill.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{skill.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl border-8 border-gray-50">
              <img
                src="https://picsum.photos/seed/workspace/1000/1000"
                alt="My Workspace"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-blue-600 rounded-3xl -z-10 animate-pulse opacity-20"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border border-blue-600/20 rounded-full scale-125 -z-10"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
