import { useRef, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 px-6 overflow-hidden bg-transparent">
      <div className="max-w-6xl mx-auto w-full text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <div className="relative mb-12">
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center gap-4 md:gap-8 mb-2">
                <h1 className="text-6xl md:text-9xl font-display font-black tracking-tighter uppercase">
                  Hi!
                </h1>
                <div className="w-24 h-24 md:w-44 md:h-44 rounded-[40px] overflow-hidden bg-gray-800 shadow-2xl border-4 border-white/10 rotate-3 hover:rotate-0 transition-transform duration-500 z-10 mx-[-10px] md:mx-[-40px] relative">
                  <video 
                    autoPlay 
                    loop 
                    muted 
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                  >
                    <source src="https://agreed-emerald-hp4yijw8nl.edgeone.app/Gen-4%20Turbo%20-%20can%20you%20make%20it%20a%20video%20where%20the%20clouds%20moving%20and%20boy%20waving%20hi%20(1).mp4" type="video/mp4" />
                  </video>
                </div>
                <h1 className="text-6xl md:text-9xl font-display font-black tracking-tighter uppercase">
                  I'm
                </h1>
              </div>
              <h1 className="text-7xl md:text-[10rem] font-display font-black tracking-tighter uppercase leading-[0.8] mt-[-10px] md:mt-[-30px]">
                Homoloy
              </h1>
            </div>
          </div>
          
          <p className="text-xl opacity-80 max-w-2xl mb-10 leading-relaxed">
            A UI/UX designer dedicated to bridging the gap between human needs and technical constraints with elegant, functional solutions.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#work"
              className="px-8 py-4 bg-white text-gray-900 rounded-full font-medium flex items-center gap-2 hover:bg-gray-100 transition-all shadow-lg"
            >
              View My Work
              <ArrowDownRight size={20} />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
