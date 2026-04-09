import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'motion/react';
import { ArrowDown } from 'lucide-react';

const CustomCursor: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isWorkSection, setIsWorkSection] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 150 };
  const springX = useSpring(cursorX, springConfig);
  const springY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const handleScroll = () => {
      // If scrolled more than 80% of viewport height, we're likely in the work section
      setIsWorkSection(window.scrollY > window.innerHeight * 0.8);
    };

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      // Check if hovering over interactive elements
      const target = e.target as HTMLElement;
      const isClickable = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') ||
        window.getComputedStyle(target).cursor === 'pointer';
      
      setIsHovering(!!isClickable);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [cursorX, cursorY, isVisible]);

  return (
    <motion.div
      className="fixed top-0 left-0 z-[9999] pointer-events-none flex items-center justify-center"
      animate={{
        scale: (isHovering || isWorkSection) ? 0.25 : 1,
        opacity: isVisible ? 1 : 0,
      }}
      style={{
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
      }}
    >
      <div className="relative w-24 h-24 flex items-center justify-center">
        {/* Orange Dot (Visible in work section OR when hovering) */}
        <motion.div
          animate={{
            opacity: (isWorkSection || isHovering) ? 1 : 0,
            scale: (isWorkSection || isHovering) ? 1 : 0,
          }}
          className="absolute w-full h-full bg-[#FF4D21] rounded-full shadow-lg"
        />

        {/* Rotating Image Background (Hidden in work section OR when hovering) */}
        <motion.div
          animate={{ 
            rotate: 360,
            opacity: (isVisible && !isWorkSection && !isHovering) ? 1 : 0
          }}
          transition={{ 
            rotate: { duration: 10, repeat: Infinity, ease: "linear" },
            opacity: { duration: 0.2 }
          }}
          className="absolute inset-0 rounded-full overflow-hidden"
        >
          <img 
            src="https://precious-amber-pxtd3x2yxp.edgeone.app/Scroll_down_button_design-removebg-preview.png" 
            alt="Scroll Down" 
            className="w-full h-full object-cover scale-110"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Center Arrow (Hidden in work section OR when hovering) */}
        <motion.div
          animate={{
            opacity: (isHovering || isWorkSection) ? 0 : 1,
            y: isHovering ? 10 : 0,
            scale: isHovering ? 0.5 : 1
          }}
        >
          <ArrowDown size={24} className="text-white relative z-10 drop-shadow-lg" strokeWidth={3} />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default CustomCursor;
