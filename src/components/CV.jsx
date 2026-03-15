// src/components/CV.jsx
import { useEffect, useRef } from "react";

export default function CV() {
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
    <section id="cv" className="px-6 py-24 md:px-16 lg:px-32 max-w-6xl mx-auto">
      {/* Card */}
      <div
        ref={addRef}
        className="reveal flex flex-col md:flex-row items-center justify-between gap-8 bg-gray-900 border border-gray-800 rounded-2xl px-8 py-10"
      >
        {/* Left — Text */}
        <div
          ref={addRef}
          className="reveal-left flex flex-col gap-3 text-center md:text-left"
        >
          <span className="text-blue-500 font-mono text-sm tracking-widest uppercase">
            My Resume
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Want to know more?
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-md">
            Download my CV to see my full experience, education, and everything
            I bring to the table.
          </p>
        </div>

        {/* Right — Button */}
        <div ref={addRef} className="reveal-right flex-shrink-0">
          <a
            href="/chinonso-cv.pdf"
            download
            className="flex items-center gap-3 px-8 py-4 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-xl transition-colors duration-200"
          >
            <i className="fa-solid fa-download text-base" />
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
}
