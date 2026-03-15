// src/components/Hero.jsx
import { useState, useEffect } from "react";

const headlines = [
  "Building AI-driven applications.",
  "Crafting interactive web experiences.",
  "Turning ideas into frontend reality.",
];

export default function Hero() {
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setHeadlineIndex((prev) => (prev + 1) % headlines.length);
        setVisible(true);
      }, 400);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col-reverse md:flex-row items-center justify-center gap-10 px-6 py-28 md:px-16 lg:px-32 max-w-6xl mx-auto"
    >
      {/* Text Content */}
      <div className="flex-1 flex flex-col gap-5 text-center md:text-left">
        {/* Eyebrow */}
        <span className="animate-fade-up delay-100 text-blue-500 font-mono text-sm tracking-widest uppercase">
          Frontend Developer
        </span>

        {/* Name */}
        <h1 className="animate-fade-up delay-200 text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
          Chinonso <span className="text-blue-500">Faithful</span> Chinatuka
        </h1>

        {/* Dynamic Headline */}
        <p
          className="text-gray-400 text-lg sm:text-xl font-light transition-opacity duration-400 animate-fade-up delay-300"
          style={{ opacity: visible ? 1 : 0, transition: "opacity 0.4s ease" }}
        >
          {headlines[headlineIndex]}
        </p>

        {/* Location */}
        <p className="animate-fade-up delay-400 text-gray-500 text-sm font-mono">
          📍 University of Port Harcourt, Nigeria
        </p>

        {/* CTAs */}
        <div className="animate-fade-up delay-500 flex flex-col sm:flex-row gap-4 mt-4 justify-center md:justify-start">
          <a
            href="#projects"
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg text-center transition-colors duration-200"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white font-semibold rounded-lg text-center transition-colors duration-200"
          >
            Get in Touch
          </a>
        </div>
      </div>

      {/* Portrait */}
      <div className="animate-scale-in delay-300 flex-shrink-0">
        <div className="w-48 h-48 sm:w-60 sm:h-60 md:w-72 md:h-72 rounded-full overflow-hidden border-4 border-blue-500 shadow-lg shadow-blue-500/20">
          <img
            src="/portrait-hero.jpeg"
            alt="Chinonso Faithful Chinatuka"
            className="w-full h-full object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
}
