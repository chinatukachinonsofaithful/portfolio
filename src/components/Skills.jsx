// src/components/Skills.jsx
import { useEffect, useRef } from "react";
import skills from "../data/skills";

export default function Skills() {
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
      { threshold: 0.15 },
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

  return (
    <section
      id="skills"
      className="px-6 py-24 md:px-16 lg:px-32 max-w-6xl mx-auto"
    >
      {/* Section Label */}
      <div ref={addRef} className="reveal mb-12">
        <span className="text-blue-500 font-mono text-sm tracking-widest uppercase">
          What I Know
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
          Skills
        </h2>
      </div>

      {/* Mobile — stacked single column */}
      <div className="flex flex-col gap-6 lg:hidden">
        {skills.map((group, groupIndex) => (
          <div
            key={group.category}
            ref={addRef}
            className="reveal flex flex-col gap-4 bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-blue-500/50 transition-colors duration-300"
            style={{ animationDelay: `${groupIndex * 0.1}s` }}
          >
            {/* Icon */}
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
              <i className={`${group.icon} text-blue-500 text-xl`} />
            </div>

            {/* Category */}
            <h3 className="text-white font-semibold text-base">
              {group.category}
            </h3>

            {/* Skills List */}
            <ul className="flex flex-col gap-2">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="flex items-center gap-2 text-gray-400 text-sm"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Desktop — true mosaic, 3 columns, natural heights */}
      <div
        className="hidden lg:block"
        style={{
          columnCount: 3,
          columnGap: "1.5rem",
        }}
      >
        {skills.map((group, groupIndex) => (
          <div
            key={group.category}
            ref={addRef}
            className="reveal flex flex-col gap-4 bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-blue-500/50 transition-colors duration-300"
            style={{
              breakInside: "avoid",
              marginBottom: "1.5rem",
              animationDelay: `${groupIndex * 0.1}s`,
            }}
          >
            {/* Icon */}
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
              <i className={`${group.icon} text-blue-500 text-xl`} />
            </div>

            {/* Category */}
            <h3 className="text-white font-semibold text-base">
              {group.category}
            </h3>

            {/* Skills List */}
            <ul className="flex flex-col gap-2">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="flex items-center gap-2 text-gray-400 text-sm"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
