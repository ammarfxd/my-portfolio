"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Project } from "../../types";
import SectionHeading from "./ui/SectionHeading";
import Button from "./ui/Button";

// Simulated API call
const fetchProjects = (): Promise<Project[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: "1",
          title: "Kamly Health Dashboard",
          description:
            "A comprehensive health analytics platform for tracking calories and water balance with real-time visualizations.",
          tags: ["React", "Next.js", "Recharts", "Tailwind"],
          imageUrl: "https://picsum.photos/800/600?random=1",
          githubUrl: "#",
          demoUrl: "#",
          featured: true,
        },
        {
          id: "2",
          title: "E-Commerce Redesign",
          description:
            "Full stack redesign of a major fashion retailer featuring headless CMS integration and Stripe payments.",
          tags: ["TypeScript", "Node.js", "PostgreSQL", "Stripe"],
          imageUrl: "https://picsum.photos/800/600?random=2",
          githubUrl: "#",
          demoUrl: "#",
        },
        {
          id: "3",
          title: "TaskMaster AI",
          description:
            "Productivity application leveraging OpenAI API to auto-categorize and prioritize daily developer tasks.",
          tags: ["OpenAI", "React", "Zustand", "Vercel"],
          imageUrl: "https://picsum.photos/800/600?random=3",
          githubUrl: "#",
          demoUrl: "#",
        },
        {
          id: "4",
          title: "CryptoFolio Tracker",
          description:
            "Real-time cryptocurrency portfolio tracker using WebSocket connections for live price updates.",
          tags: ["WebSockets", "React", "D3.js", "Firebase"],
          imageUrl: "https://picsum.photos/800/600?random=4",
          githubUrl: "#",
          demoUrl: "#",
        },
      ]);
    }, 1500); // Simulate network latency
  });
};

const Projects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const data = await fetchProjects();
        setProjects(data);
      } catch (err) {
        setError("Failed to load projects. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    loadProjects();
  }, []);

  return (
    <section id="projects" className="py-24 relative">
      <SectionHeading
        subtitle="Portfolio"
        title="Featured"
        highlight="projects"
      />

      {error && (
        <div className="text-center text-red-400 bg-red-400/10 p-4 rounded-lg max-w-md mx-auto">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading
          ? // Loading Skeletons
            Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="rounded-xl overflow-hidden bg-surface h-[400px] animate-pulse"
              >
                <div className="h-48 bg-slate-800" />
                <div className="p-6 space-y-4">
                  <div className="h-6 bg-slate-800 rounded w-3/4" />
                  <div className="h-4 bg-slate-800 rounded w-full" />
                  <div className="h-4 bg-slate-800 rounded w-5/6" />
                  <div className="flex gap-2 mt-4">
                    <div className="h-6 w-16 bg-slate-800 rounded-full" />
                    <div className="h-6 w-16 bg-slate-800 rounded-full" />
                  </div>
                </div>
              </div>
            ))
          : projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
      </div>

      {!loading && projects.length === 0 && !error && (
        <div className="text-center text-slate-500 py-10">
          No projects found. Check back soon!
        </div>
      )}

      <div className="mt-16 text-center">
        <Button variant="outline" href="https://github.com" target="_blank">
          View Full Archive
        </Button>
      </div>
    </section>
  );
};

const ProjectCard: React.FC<{ project: Project; index: number }> = ({
  project,
  index,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={`group relative rounded-xl overflow-hidden bg-surface border border-white/5 hover:border-primary/50 transition-colors duration-300 flex flex-col ${project.featured ? "md:col-span-2 lg:col-span-2" : ""}`}
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={project.imageUrl}
          alt={project.title}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-[#121212]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-sm">
          <Button
            href={project.githubUrl}
            variant="outline"
            className="!px-4 !py-2 text-sm bg-black/50 border-white/20 text-white hover:bg-primary hover:border-primary"
          >
            Code
          </Button>
          <Button
            href={project.demoUrl}
            variant="primary"
            className="!px-4 !py-2 text-sm"
          >
            Live Demo
          </Button>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Projects;
