import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

const PHILOSOPHY_ITEMS = [
  "My work blends aesthetics, usability, and strategy to create experiences that feel effortless yet impactful.",
  "Rooted in empathy and driven by curiosity, I strive to solve real problems, not just design interfaces.",
  "From concept to execution, I focus on crafting products that resonate with users and scale with purpose.",
  "I believe great design is invisible, it guides, supports, and enhances without overwhelming the user.",
  "Constantly evolving, I explore new tools and ideas to push the boundaries of meaningful digital experiences."
];

export default function ScrollPhilosophy() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <section ref={containerRef} className="relative h-[500vh] bg-white">
      <div className="sticky top-0 h-screen flex items-center justify-center px-6 overflow-hidden">
        <div className="max-w-4xl w-full relative h-[400px] flex items-center justify-center">
          {PHILOSOPHY_ITEMS.map((text, index) => {
            // Define scroll ranges for each item
            // Item 0: 0 to 0.33
            // Item 1: 0.33 to 0.66
            // Item 2: 0.66 to 1.0
            const start = index / PHILOSOPHY_ITEMS.length;
            const end = (index + 1) / PHILOSOPHY_ITEMS.length;
            const mid = (start + end) / 2;

            // Opacity: fades in, stays, fades out
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const opacity = useTransform(
              scrollYProgress,
              [start, mid - 0.1, mid + 0.1, end],
              [0, 1, 1, 0]
            );

            // Y position: slides up slightly
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const y = useTransform(
              scrollYProgress,
              [start, end],
              [50, -50]
            );

            return (
              <motion.div
                key={index}
                style={{ opacity, y }}
                className="absolute text-center"
              >
                <h3 className="text-3xl md:text-5xl font-display font-medium text-gray-900 leading-tight">
                  {text}
                </h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
