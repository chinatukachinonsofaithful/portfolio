// src/components/Projects.jsx
import { useEffect, useRef } from "react";
import projects from "../data/projects";

export default function Projects() {
  const revealRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    revealRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const addRef = (el) => {
    if (el && !revealRefs.current.includes(el)) {
      revealRefs.current.push(el);
    }
  };

  const COLS = 3;
  const total = projects.length;
  const remainder = total % COLS;

  const getSpan = (index) => {
    if (remainder === 0) return 1;
    const orphanStart = total - remainder;
    if (index >= orphanStart) {
      return COLS / remainder;
    }
    return 1;
  };

  const ProjectCard = ({ project, index }) => (
    <div
      ref={addRef}
      className="reveal flex flex-col justify-between bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-blue-500/50 transition-colors duration-300 h-full"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="flex flex-col gap-3">
        <div>
          <h3 className="text-white font-bold text-lg">{project.title}</h3>
          <p className="text-blue-500 text-sm font-mono mt-0.5">
            {project.subtitle}
          </p>
        </div>
        <p className="text-gray-400 text-sm leading-relaxed">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mt-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-mono px-2 py-1 rounded-md bg-gray-800 text-gray-300 border border-gray-700"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4 mt-6 pt-4 border-t border-gray-800">
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-blue-500 hover:text-blue-400 transition-colors duration-200"
          >
            Live ↗
          </a>
        )}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-gray-400 hover:text-white transition-colors duration-200"
          >
            GitHub ↗
          </a>
        )}
      </div>
    </div>
  );

  return (
    <section
      id="projects"
      className="px-6 py-24 md:px-16 lg:px-32 max-w-6xl mx-auto"
    >
      {/* Section Label */}
      <div ref={addRef} className="reveal mb-12">
        <span className="text-blue-500 font-mono text-sm tracking-widest uppercase">
          My Work
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
          Projects
        </h2>
      </div>

      {/* Mobile — 1 col, full width always */}
      <div className="flex flex-col gap-6 lg:hidden">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>

      {/* Desktop — 3 col smart fill, no empty spaces */}
      <div
        className="hidden lg:grid gap-6"
        style={{ gridTemplateColumns: "repeat(3, 1fr)" }}
      >
        {projects.map((project, index) => (
          <div
            key={project.id}
            style={{
              gridColumn: `span ${getSpan(index)}`,
            }}
          >
            <ProjectCard project={project} index={index} />
          </div>
        ))}
      </div>
    </section>
  );
}
