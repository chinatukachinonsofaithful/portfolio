// src/components/Contact.jsx
import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import links from "../data/links";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const validate = (formData) => {
  const errors = {};
  if (!formData.from_name.trim()) {
    errors.from_name = "Name is required.";
  } else if (formData.from_name.trim().length < 2) {
    errors.from_name = "Name must be at least 2 characters.";
  }
  if (!formData.from_email.trim()) {
    errors.from_email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.from_email)) {
    errors.from_email = "Please enter a valid email address.";
  }
  if (!formData.message.trim()) {
    errors.message = "Message is required.";
  } else if (formData.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters.";
  }
  return errors;
};

export default function Contact() {
  const revealRefs = useRef([]);
  const formRef = useRef();
  const [status, setStatus] = useState("idle");
  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error as user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const fieldErrors = validate(formData);
    setErrors((prev) => ({ ...prev, [name]: fieldErrors[name] || "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Mark all fields as touched
    setTouched({ from_name: true, from_email: true, message: true });

    const fieldErrors = validate(formData);
    setErrors(fieldErrors);

    if (Object.keys(fieldErrors).length > 0) return;

    setStatus("sending");

    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, {
        publicKey: PUBLIC_KEY,
      });
      setStatus("success");
      setFormData({ from_name: "", from_email: "", message: "" });
      setTouched({});
      setErrors({});
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("error");
    }
  };

  const getFieldClass = (field) =>
    `bg-gray-800 border rounded-lg px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none transition-colors duration-200 w-full ${
      touched[field] && errors[field]
        ? "border-red-500 focus:border-red-500"
        : "border-gray-700 focus:border-blue-500"
    }`;

  return (
    <section
      id="contact"
      className="px-6 py-24 md:px-16 lg:px-32 max-w-6xl mx-auto"
    >
      {/* Section Label */}
      <div ref={addRef} className="reveal mb-12">
        <span className="text-blue-500 font-mono text-sm tracking-widest uppercase">
          Get In Touch
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
          Contact
        </h2>
      </div>

      {/* Split Layout */}
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Left — Links */}
        <div ref={addRef} className="reveal-left flex flex-col gap-6 lg:w-2/5">
          <p className="text-gray-400 text-base leading-relaxed">
            Have a project in mind, a question, or just want to say hi? Reach
            out through any of these channels or send a message directly.
          </p>

          <div className="flex flex-col gap-4 mt-2">
            {links.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                target={link.label !== "Email" ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <div className="w-10 h-10 rounded-lg bg-gray-900 border border-gray-800 flex items-center justify-center group-hover:border-blue-500 group-hover:bg-blue-500/10 transition-colors duration-200 flex-shrink-0">
                  <i
                    className={`${link.icon} text-gray-400 group-hover:text-blue-500 text-sm transition-colors duration-200`}
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-gray-500 text-xs font-mono uppercase tracking-wider">
                    {link.label}
                  </span>
                  <span className="text-gray-300 text-sm group-hover:text-blue-400 transition-colors duration-200 break-all">
                    {link.display}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Right — Form */}
        <div
          ref={addRef}
          className="reveal-right flex-1 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8"
        >
          {status === "success" ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 py-12 text-center">
              <div className="w-14 h-14 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                <i className="fa-solid fa-check text-blue-500 text-xl" />
              </div>
              <h3 className="text-white font-bold text-xl">Message Sent!</h3>
              <p className="text-gray-400 text-sm max-w-xs">
                Thanks for reaching out. I'll get back to you as soon as
                possible.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="mt-2 text-sm text-gray-500 hover:text-white transition-colors duration-200"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="flex flex-col gap-5"
              noValidate
            >
              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-gray-400 text-sm font-mono">Name</label>
                <input
                  type="text"
                  name="from_name"
                  value={formData.from_name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Your name"
                  className={getFieldClass("from_name")}
                />
                {touched.from_name && errors.from_name && (
                  <p className="text-red-400 text-xs mt-0.5 flex items-center gap-1">
                    <i className="fa-solid fa-circle-exclamation text-xs" />
                    {errors.from_name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label className="text-gray-400 text-sm font-mono">Email</label>
                <input
                  type="email"
                  name="from_email"
                  value={formData.from_email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="your@email.com"
                  className={getFieldClass("from_email")}
                />
                {touched.from_email && errors.from_email && (
                  <p className="text-red-400 text-xs mt-0.5 flex items-center gap-1">
                    <i className="fa-solid fa-circle-exclamation text-xs" />
                    {errors.from_email}
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label className="text-gray-400 text-sm font-mono">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  rows={5}
                  placeholder="What's on your mind?"
                  className={`${getFieldClass("message")} resize-none`}
                />
                {touched.message && errors.message && (
                  <p className="text-red-400 text-xs mt-0.5 flex items-center gap-1">
                    <i className="fa-solid fa-circle-exclamation text-xs" />
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Error Message */}
              {status === "error" && (
                <p className="text-red-400 text-sm text-center flex items-center justify-center gap-2">
                  <i className="fa-solid fa-triangle-exclamation" />
                  Something went wrong. Please try again or email me directly.
                </p>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-500/50 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors duration-200 mt-2 flex items-center justify-center gap-2"
              >
                {status === "sending" ? (
                  <>
                    <i className="fa-solid fa-spinner fa-spin text-sm" />
                    Sending...
                  </>
                ) : (
                  "Send Message"
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
