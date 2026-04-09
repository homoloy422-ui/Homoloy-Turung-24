import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Project } from '../types';
import { ArrowRight } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  index: number;
  onView: (project: Project) => void;
  className?: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, onView, className = "" }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Smooth fade in as it enters the viewport and shrink/fade as it leaves
  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.1, 0.8, 1], [0.8, 1, 1, 0.5]);
  const y = useTransform(scrollYProgress, [0.8, 1], [0, -100]);
  const rotate = useTransform(scrollYProgress, [0.8, 1], [0, -5]);

  return (
    <motion.div 
      ref={containerRef} 
      style={{ opacity, scale, y, rotate }}
      className={`relative group cursor-pointer overflow-hidden rounded-[32px] ${className}`}
      onClick={() => onView(project)}
    >
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.5, ease: "circOut" }}
        className="relative w-full h-full min-h-[300px]"
        style={{ backgroundColor: project.accentColor || '#111' }}
      >
        {/* Full Background Image */}
        <div className="absolute inset-0 z-0">
          <motion.img
            initial={{ scale: 1.1, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10" />
        </div>

        {/* Content Overlay */}
        <div className="relative z-20 h-full p-8 flex flex-col justify-end">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/10 rounded-full text-[10px] font-bold tracking-widest uppercase text-white/80">
              {project.role}
            </span>
          </div>
          <h3 
            className="text-3xl md:text-4xl font-display font-bold leading-tight tracking-tight mb-2"
            style={{ color: project.titleColor || '#FFFFFF' }}
          >
            {project.title}
          </h3>
          <p className="text-sm text-white/60 max-w-md line-clamp-2 font-medium">
            {project.description}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProjectCard;
