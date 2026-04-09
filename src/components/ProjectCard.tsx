import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Project } from '../types';
import { ArrowRight } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  index: number;
  onView: (project: Project) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, onView }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Smooth fade in as it enters the viewport and shrink/fade as it leaves
  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.7, 0.95], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.1, 0.7, 0.95], [0.9, 1, 1, 0.5]);
  const rotate = useTransform(scrollYProgress, [0.7, 0.95], [0, -5]);
  const y = useTransform(scrollYProgress, [0.7, 0.95], [0, -100]);

  return (
    <div ref={containerRef} className="w-full mb-24 last:mb-0">
      <motion.div
        style={{ 
          opacity,
          scale,
          rotate,
          y,
          zIndex: index + 1,
          top: `calc(10vh + ${index * 20}px)`
        }}
        className="sticky w-full"
      >
        <motion.div
          whileHover={{ scale: 0.98 }}
          transition={{ duration: 0.5, ease: "circOut" }}
          className="group relative w-full min-h-[450px] md:min-h-[560px] rounded-[40px] overflow-hidden shadow-2xl cursor-pointer"
          style={{ backgroundColor: project.accentColor || '#000000' }}
          onClick={() => onView(project)}
        >
          {/* Full Background Image */}
          <div className="absolute inset-0 z-0">
            <motion.img
              initial={{ scale: 1.1, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              src={project.imageUrl}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60"
              referrerPolicy="no-referrer"
            />
            {/* Solid Black Overlay for readability - uniform dark look */}
            <div className="absolute inset-0 bg-black/50 z-10" />
          </div>

          {/* Content Overlay */}
          <div className="relative z-20 h-full p-10 md:p-16 flex flex-col justify-between min-h-[450px] md:min-h-[560px]">
            <div className="mt-8">
              <div className="flex flex-wrap gap-4 mb-6">
                <span className="px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-xs font-bold tracking-widest uppercase text-white/90">
                  {project.role}
                </span>
                {project.duration && (
                  <span className="px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-xs font-bold tracking-widest uppercase text-white/90">
                    {project.duration}
                  </span>
                )}
              </div>
              <h3 
                className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[0.9] tracking-tighter mb-6 max-w-2xl"
                style={{ color: project.titleColor || '#FFFFFF' }}
              >
                {project.title}
              </h3>
              <p className="text-lg md:text-xl text-white/70 max-w-xl font-medium leading-relaxed line-clamp-2">
                {project.description}
              </p>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="self-start px-10 py-5 bg-white text-gray-900 rounded-full font-bold flex items-center gap-3 shadow-xl hover:bg-gray-50 transition-all"
            >
              View Case Study
              <ArrowRight size={22} className="text-blue-600" />
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ProjectCard;
