import React from 'react';
import { motion } from 'motion/react';
import { Project } from '../types';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface ProjectDetailProps {
  project: Project;
  onBack: () => void;
}

const ProjectDetail: React.FC<ProjectDetailProps> = ({ project, onBack }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black overflow-y-auto"
    >
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="sticky top-8 z-[60] mb-12">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-6 py-3 bg-white text-gray-900 hover:bg-gray-100 transition-all rounded-full shadow-lg border border-gray-200 group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            Back to Work
          </button>
        </div>

        {/* Hero Section */}
        <div className="mb-20">
          <span className="text-sm font-semibold text-[#FF6B00] uppercase tracking-widest mb-4 block">
            {project.category}
          </span>
          <h1 className="text-6xl md:text-8xl font-display font-bold text-white mb-8 leading-tight">
            {project.title}
          </h1>
          <p className="text-xl text-white/70 max-w-3xl mb-12 leading-relaxed">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-4 mb-16">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-black text-white rounded-full font-bold hover:bg-gray-800 transition-all group"
              >
                View Live Project
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
            )}

            {project.prototypeUrl && (
              <a
                href={project.prototypeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-blue-600 text-white rounded-full font-bold hover:bg-blue-700 transition-all group"
              >
                View Prototype
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-white/10">
            <div>
              <p className="text-xs font-bold text-white/50 uppercase tracking-widest mb-2">Role</p>
              <p className="text-white font-medium">{project.role}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-white/50 uppercase tracking-widest mb-2">Duration</p>
              <p className="text-white font-medium">{project.duration || 'N/A'}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-white/50 uppercase tracking-widest mb-2">Team</p>
              <p className="text-white font-medium">{project.team || 'Solo Project'}</p>
            </div>
          </div>
        </div>

        {/* Gallery */}
        {project.screens && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-32">
            {project.screens.map((screen, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="aspect-[9/16] rounded-2xl overflow-hidden border border-white/5"
              >
                <img
                  src={screen}
                  alt={`${project.title} screen ${idx + 1}`}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}
          </div>
        )}

        {/* Content Sections */}
        <div className="space-y-32 mb-32">
          {/* Challenge Image */}
          {project.challengeImageUrl && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="w-full rounded-3xl overflow-hidden shadow-xl bg-white/5 flex items-center justify-center"
              style={{ aspectRatio: project.challengeImageAspectRatio || '21/9' }}
            >
              <img
                src={project.challengeImageUrl}
                alt="Project Challenge"
                className="max-w-full max-h-full object-contain"
                style={{ transform: `scale(${project.challengeImageScale || 1.0})` }}
                referrerPolicy="no-referrer"
              />
            </motion.div>
          )}

          {/* Challenge */}
          {project.challenge && (
            <section>
              <h2 className="text-4xl font-display font-bold text-white mb-8">The Challenge</h2>
              <p className="text-xl text-white/70 leading-relaxed max-w-4xl">
                {project.challenge}
              </p>
            </section>
          )}

          {/* Solution */}
          {project.solution && (
            <section>
              <h2 className="text-4xl font-display font-bold text-white mb-8">The Solution</h2>
              <div className="space-y-6 max-w-4xl">
                {project.solution.map((item, idx) => (
                  <div key={idx} className="flex gap-6">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#FF6B00] text-white flex items-center justify-center font-bold text-sm">
                      {idx + 1}
                    </span>
                    <p className="text-lg text-white/70 leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Square Placeholder Image */}
          {project.squareImageUrl && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="max-w-2xl mx-auto aspect-square rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-white/5 flex items-center justify-center"
            >
              <img
                src={project.squareImageUrl}
                alt="Project Square Feature"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          )}

          {/* Design Process */}
          {project.process && (
            <section>
              <h2 className="text-4xl font-display font-bold text-white mb-12">Design Process</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {project.process.map((step, idx) => (
                  <div key={idx} className="p-8 rounded-3xl border border-white/10 bg-white/5">
                    <span className="text-xs font-bold text-[#FF6B00] uppercase tracking-widest mb-4 block">
                      {step.step}
                    </span>
                    <h3 className="text-xl font-bold text-white mb-4">{step.title}</h3>
                    <p className="text-white/70 leading-relaxed">{step.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Process Flows */}
          {project.processFlows && (
            <section>
              <h2 className="text-4xl font-display font-bold text-white mb-12">Process Flows</h2>
              <div className="space-y-8">
                {project.processFlows.map((flowGroup, groupIdx) => (
                  <div key={groupIdx} className="flex flex-wrap items-center gap-y-8 gap-x-4">
                    {flowGroup.map((flow, idx) => (
                      <React.Fragment key={idx}>
                        <div className="px-6 py-4 bg-white text-black rounded-xl font-bold shadow-lg">
                          {flow}
                        </div>
                        {idx < flowGroup.length - 1 && (
                          <ArrowRight className="text-[#FF6B00] w-6 h-6 flex-shrink-0" />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Information Architecture */}
          {project.informationArchitecture && (
            <section>
              <h2 className="text-4xl font-display font-bold text-white mb-8">Information Architecture</h2>
              {project.informationArchitecture.description && (
                <p className="text-xl text-white/70 leading-relaxed max-w-4xl mb-12">
                  {project.informationArchitecture.description}
                </p>
              )}
              <div className="w-full rounded-3xl overflow-hidden bg-white/5 p-4 md:p-8">
                <img 
                  src={project.informationArchitecture.imageUrl} 
                  alt="Information Architecture" 
                  className="w-full h-auto" 
                  referrerPolicy="no-referrer" 
                />
              </div>
            </section>
          )}

          {/* Key Features */}
          {project.features && (
            <section>
              <h2 className="text-4xl font-display font-bold text-white mb-12">Key Features</h2>
              <div className="space-y-24">
                {project.features.map((feature, idx) => (
                  <div key={idx} className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}>
                    <div className="flex-1">
                      <h3 className="text-3xl font-bold text-[#FF6B00]">{feature.title}</h3>
                    </div>
                    {feature.imageUrl && (
                      <div className={`flex-1 w-full ${feature.aspectRatio && feature.aspectRatio !== '9/16' ? 'max-w-2xl' : 'max-w-md'}`}>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          className="rounded-3xl overflow-hidden"
                          style={{ aspectRatio: feature.aspectRatio || '9/16' }}
                        >
                          <img
                            src={feature.imageUrl}
                            alt={feature.title}
                            className={`w-full h-full ${feature.objectFit === 'contain' ? 'object-contain bg-gray-50' : 'object-cover'}`}
                            style={{ transform: `scale(${feature.imageScale || 0.9})` }}
                            referrerPolicy="no-referrer"
                          />
                        </motion.div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Storyboarding */}
          {project.storyboarding && (
            <section>
              <h2 className="text-4xl font-display font-bold text-white mb-8">Storyboarding</h2>
              <p className="text-xl text-white/70 leading-relaxed max-w-4xl mb-12">
                {project.storyboarding.description}
              </p>
              {project.storyboarding.imageUrl && (
                <div className="w-full rounded-3xl overflow-hidden">
                  <img 
                    src={project.storyboarding.imageUrl} 
                    alt="Storyboarding" 
                    className="w-full h-auto scale-[1.65] origin-center" 
                    referrerPolicy="no-referrer" 
                  />
                </div>
              )}
              {project.storyboarding.items && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-12">
                  {project.storyboarding.items.map((item, idx) => (
                    <div key={idx} className="space-y-4">
                      <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                        <img 
                          src={item.imageUrl} 
                          alt={item.title} 
                          className="w-full h-full object-cover" 
                          referrerPolicy="no-referrer" 
                        />
                      </div>
                      <h3 className="text-xl font-bold text-white">{item.title}</h3>
                      <p className="text-white/70">{item.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Design System */}
          {project.designSystem && (
            <section>
              <h2 className="text-4xl font-display font-bold text-white mb-12">Design System</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                <div>
                  <h3 className="text-xs font-bold text-white/50 uppercase tracking-widest mb-6">Colors</h3>
                  <div className="flex gap-4">
                    {project.designSystem.colors.map((color, idx) => (
                      <div key={idx} className="flex flex-col items-center gap-2">
                        <div 
                          className="w-12 h-12 rounded-full shadow-sm" 
                          style={{ backgroundColor: color }} 
                        />
                        <span className="text-[10px] font-mono text-white/50 uppercase">{color}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white/50 uppercase tracking-widest mb-6">Typography</h3>
                  <div className="space-y-2">
                    {project.designSystem.fonts.map((font, idx) => (
                      <p key={idx} className="text-2xl font-display text-white">{font}</p>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white/50 uppercase tracking-widest mb-6">Components</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.designSystem.components.map((comp, idx) => (
                      <span key={idx} className="px-4 py-2 rounded-full bg-white/10 text-white/80 text-sm">{comp}</span>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Original Interface */}
          {project.originalScreens && (
            <section>
              <h2 className="text-4xl font-display font-bold text-white mb-12">Original Udemy Interface</h2>
              <p className="text-xl text-white/70 mb-12 max-w-3xl">
                The original Udemy mobile app interface served as the baseline for our redesign. These screens reveal the starting point of our human-centered design process, highlighting areas where user experience could be improved through better ergonomics, reduced cognitive load, and more intuitive navigation patterns.
              </p>
              <div className="space-y-12">
                {project.originalScreens.map((screen, idx) => (
                  <div key={idx} className="rounded-3xl overflow-hidden shadow-2xl bg-white/5 p-4" style={{ aspectRatio: project.originalScreensAspectRatio || 'auto' }}>
                    <img
                      src={screen}
                      alt={`Original Screen ${idx + 1}`}
                      className="w-full h-full object-cover rounded-2xl"
                      style={{ transform: `scale(${project.originalScreensScale || 1.0})` }}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Analysis Sections */}
          {project.analysisSections && project.analysisSections.map((section, idx) => (
            <section key={idx}>
              <h2 className="text-4xl font-display font-bold text-white mb-8">{section.title}</h2>
              <p className="text-xl text-white/70 mb-12 max-w-3xl">
                {section.description}
              </p>
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-white/5 p-4">
                <img
                  src={section.imageUrl}
                  alt={section.title}
                  className="w-full h-auto rounded-2xl"
                  referrerPolicy="no-referrer"
                />
              </div>
            </section>
          ))}

          {/* Outcomes */}
          {project.outcomes && (
            <section>
              <h2 className="text-4xl font-display font-bold text-white mb-12">Outcomes & Impact</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {project.outcomes.map((outcome, idx) => (
                  <div key={idx} className="p-8 rounded-2xl flex flex-col justify-center min-h-[160px] bg-white/5">
                    <p className="text-white/80 text-lg leading-relaxed">{outcome}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Footer CTA */}
        <div className="py-20 border-t border-white/10 text-center">
          <h2 className="text-4xl font-display font-bold text-white mb-4">Interested in working together?</h2>
          <p className="text-white/70 mb-12">I'm always open to discussing new projects and design opportunities.</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-4 bg-[#FF6B00] text-white rounded-full font-bold shadow-xl shadow-[#FF6B00]/20"
          >
            View More Projects
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectDetail;
