import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectCard from './components/ProjectCard';
import ProjectDetail from './components/ProjectDetail';
import BackgroundGrid from './components/BackgroundGrid';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import { PROJECTS } from './constants';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { Project } from './types';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const heroContainerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroContainerRef,
    offset: ["start start", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const rotate = useTransform(scrollYProgress, [0, 0.8], [0, -10]);

  useEffect(() => {
    let startY: number;
    let startScrollY: number;

    const handleMouseDown = (e: MouseEvent) => {
      // Don't trigger drag scroll on interactive elements
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') ||
        window.getComputedStyle(target).cursor === 'pointer'
      ) return;

      setIsDragging(true);
      startY = e.pageY - window.scrollY;
      startScrollY = window.scrollY;
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      e.preventDefault();
      const y = e.pageY - window.scrollY;
      const walk = (y - startY) * 1.5; // Scroll speed multiplier
      window.scrollTo(0, startScrollY - walk);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div className={`min-h-screen text-white font-sans selection:bg-blue-900 selection:text-blue-100 transition-colors duration-300 cursor-none ${isDragging ? 'select-none' : ''}`}>
      <CustomCursor isDragging={isDragging} />
      <BackgroundGrid />
      <Navbar />
      
      <main>
        <div ref={heroContainerRef} className="relative h-[150vh]">
          <motion.div 
            className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden z-10"
            style={{ 
              scale, 
              opacity, 
              y,
              rotate
            }}
          >
            <Hero />
          </motion.div>
        </div>
        
        {/* Work Section */}
        <section id="work" className="relative z-20 pt-32 pb-[50vh] px-6 overflow-hidden bg-black/40 backdrop-blur-[2px]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="max-w-2xl"
              >
                <h2 className="text-sm font-semibold text-blue-400 uppercase tracking-widest mb-4">
                  Selected Work
                </h2>
                <h3 className="text-5xl md:text-7xl font-display font-bold leading-[0.95]">
                  Work
                </h3>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="hidden md:block"
              >
                <p className="text-lg opacity-70 max-w-xs text-right leading-relaxed">
                  A collection of projects that showcase my process and problem-solving skills.
                </p>
              </motion.div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PROJECTS.map((project, index) => {
                // Bento grid logic
                let gridClass = "";
                if (index === 0) gridClass = "md:col-span-1 h-[510px]"; // Swarashiya - Portrait
                else if (index === 1) gridClass = "md:col-span-2 h-[510px]"; // Stratox - Landscape
                else if (index === 2) gridClass = "md:col-span-2 h-[510px]"; // Hoychoy - Landscape
                else if (index === 3) gridClass = "md:col-span-1 h-[510px]"; // Udemy - Portrait
                
                return (
                  <ProjectCard 
                    key={project.id} 
                    project={project} 
                    index={index} 
                    onView={setSelectedProject}
                    className={gridClass}
                  />
                );
              })}
            </div>
          </div>
        </section>
        
        {/* Testimonial Section */}
        <section className="py-32 px-6 relative overflow-hidden">
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <span className="text-6xl font-serif italic mb-8 block opacity-50">"</span>
              <h3 className="text-3xl md:text-4xl font-display font-medium leading-relaxed mb-12">
                Homoloy has an incredible ability to translate complex business requirements into intuitive and beautiful user experiences. He's a true professional and a joy to work with.
              </h3>
              <div className="flex items-center justify-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden">
                  <img src="https://costly-magenta-k8lyz1n5cg.edgeone.app/hoychoy%20client.jpeg" alt="Sarah Johnson" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="text-left">
                  <p className="font-bold">Shradhanshu Baruah</p>
                  <p className="text-sm text-blue-400">Owner, Hoychoy Cafe</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      
      <Footer />

      <AnimatePresence>
        {selectedProject && (
          <ProjectDetail 
            project={selectedProject} 
            onBack={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
