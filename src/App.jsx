// src/App.jsx
import React from "react";
import { Analytics } from "@vercel/analytics/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import CV from "./components/CV";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <main className="bg-gray-950 min-h-screen font-sans">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <CV />
      <Contact />
      <Footer />
      <Analytics />
    </main>
  );
}
