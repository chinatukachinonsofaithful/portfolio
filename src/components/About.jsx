// src/components/About.jsx
import { useEffect, useRef } from "react";

export default function About() {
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
      id="about"
      className="px-6 py-24 md:px-16 lg:px-32 max-w-6xl mx-auto"
    >
      {/* Section Label */}
      <div ref={addRef} className="reveal mb-12">
        <span className="text-blue-500 font-mono text-sm tracking-widest uppercase">
          About Me
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
          Who I Am
        </h2>
      </div>

      {/* Content */}
      <div className="flex flex-col md:flex-row gap-12 items-center md:items-start">
        {/* Portrait */}
        <div ref={addRef} className="reveal-scale flex-shrink-0">
          <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-2xl overflow-hidden border-2 border-blue-500/40 shadow-lg shadow-blue-500/10">
            <img
              src="/portrait-about.jpg"
              alt="Chinonso Faithful Chinatuka"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        {/* Bio */}
        <div className="flex flex-col gap-6 text-center md:text-left">
          <p
            ref={addRef}
            className="reveal text-gray-300 text-base sm:text-lg leading-relaxed"
          >
            I'm{" "}
            <span className="text-white font-semibold">
              Chinonso Faithful Chinatuka
            </span>{" "}
            — a frontend developer passionate about creating AI-enhanced
            applications that solve real problems. I'm currently studying
            Information Technology at the{" "}
            <span className="text-blue-500">
              University of Port Harcourt, Nigeria
            </span>
            .
          </p>

          <p
            ref={addRef}
            className="reveal delay-100 text-gray-400 text-base leading-relaxed"
          >
            I specialise in building interactive, user-friendly web solutions
            with measurable impact — managing full project lifecycles from
            design and architecture through to deployment and iteration.
          </p>

          {/* Strengths */}
          <div
            ref={addRef}
            className="reveal delay-200 grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2"
          >
            {[
              {
                title: "Problem Solving",
                desc: "Logical thinking and structured solutions.",
              },
              {
                title: "AI Integration",
                desc: "Practical AI-powered apps that engage users.",
              },
              {
                title: "UX & Frontend",
                desc: "Usability, responsive design, polished UI.",
              },
              {
                title: "Rapid Learning",
                desc: "Quickly integrates new tools and frameworks.",
              },
            ].map((strength) => (
              <div
                key={strength.title}
                className="flex flex-col gap-1 bg-gray-900 border border-gray-800 rounded-xl px-4 py-3"
              >
                <span className="text-blue-500 text-sm font-semibold">
                  {strength.title}
                </span>
                <span className="text-gray-400 text-sm">{strength.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
