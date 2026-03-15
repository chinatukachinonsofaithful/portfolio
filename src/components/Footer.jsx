// src/components/Footer.jsx
import links from "../data/links";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-800 px-6 py-10 md:px-16 lg:px-32">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left — Name & tagline */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <img
            src="/logo.png"
            alt="Chinonso Faithful Chinatuka"
            className="h-8 w-auto object-contain mb-1"
          />
          <p className="text-gray-500 text-xs font-mono">
            Frontend Developer · Building AI-driven applications
          </p>
          <p className="text-gray-600 text-xs font-mono">
            © {year} Chinonso Faithful Chinatuka. All rights reserved.
          </p>
        </div>

        {/* Right — Social Icons */}
        <div className="flex items-center gap-4">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.label !== "Email" ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={link.label}
              className="w-9 h-9 rounded-lg bg-gray-900 border border-gray-800 flex items-center justify-center hover:border-blue-500 hover:bg-blue-500/10 transition-colors duration-200"
            >
              <i
                className={`${link.icon} text-gray-400 hover:text-blue-500 text-sm transition-colors duration-200`}
              />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
