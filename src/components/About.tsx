"use client";

import { motion } from "framer-motion";
import SectionHeading from "./ui/SectionHeading";
import Button from "./ui/Button";

const skills = [
  {
    category: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "PostgreSQL", "Supabase"],
  },
  { category: "Tools", items: ["Git", "Docker", "Figma", "VS Code"] },
];

const About = () => {
  return (
    <section id="about" className="py-24">
      <SectionHeading subtitle="My Bio" title="About" highlight="me" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-white mb-6">
            A builder with a passion for{" "}
            <span className="text-primary">pixel-perfect</span> detail.
          </h3>
          <p className="text-slate-400 mb-6 leading-relaxed">
            I started my journey in web development 5 years ago, tinkering with
            HTML and CSS in my dorm room. Fast forward to today, I&apos;ve had
            the privilege of building software for a
            <span className="text-slate-200"> fintech startup</span>, a{" "}
            <span className="text-slate-200"> non-profit</span>, and various
            freelance clients.
          </p>
          <p className="text-slate-400 mb-8 leading-relaxed">
            My main focus these days is building accessible, inclusive products
            and digital experiences for a variety of clients. I believe that
            good design is not just about how it looks, but how it works.
          </p>

          <div className="space-y-6">
            {skills.map((skillGroup) => (
              <div key={skillGroup.category}>
                <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-3">
                  {skillGroup.category}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-surface border border-white/5 rounded text-sm text-slate-400 hover:text-primary hover:border-primary/30 transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <Button
              href="/resume.pdf"
              variant="primary"
              icon={
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                  />
                </svg>
              }
            >
              Download Resume
            </Button>
          </div>
        </motion.div>

        {/* Image Content */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative group mx-auto md:mx-0"
        >
          {/* Decorative Circle */}
          <div className="absolute top-0 right-0 -mr-4 -mt-4 w-full h-full rounded-2xl border-2 border-primary/30 translate-x-4 translate-y-4 transition-transform group-hover:translate-x-2 group-hover:translate-y-2" />

          <div className="relative rounded-2xl overflow-hidden aspect-4/5 max-w-sm bg-surface">
            <img
              src="https://picsum.photos/600/800?grayscale"
              alt="Daniel Ochi"
              className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-500"
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent opacity-60" />

            {/* Tech Badges floating */}
            <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
              <div className="bg-background/80 backdrop-blur p-3 rounded-lg border border-white/10">
                <p className="text-xs text-primary font-bold">Current Status</p>
                <p className="text-sm text-white">Building cool things</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
