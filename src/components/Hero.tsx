"use client";

import { motion } from "framer-motion";
import Button from "./ui/Button";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20">
      <div className="w-full max-w-4xl mx-auto text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-6">
            Available for new projects
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight"
        >
          Building digital experiences that{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">
            matter.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Hi, I&apos;m <strong className="text-white">&apos;Ammar</strong>. A
          seasoned Frontend Developer transforming complex requirements into
          stunning, high-performance web applications.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button href="#projects">
            See My Work
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-4 h-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 8.25l-7.5 7.5-7.5-7.5"
              />
            </svg>
          </Button>
          <Button href="#contact" variant="outline">
            Let&apos;s Talk
          </Button>
        </motion.div>

        {/* Code Snippet Decoration */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="absolute top-[55vh] left-0 -translate-y-1/2 -z-10 hidden lg:block font-mono text-sm text-slate-700 pointer-events-none select-none blur-[1px]"
        >
          <pre>{`
const developer = {
  name: 'Fakhruddin Ammar',
  skills: ['React', 'TS', 'Node','Next.js','Tailwind CSS'],
  hardWorker: true,
  coffee: true
};

function buildFuture() {
  return developer.skills.map(skill => 
    createMagic(skill)
  );
}
          `}</pre>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
