"use client";

import FadeIn from "../components/FadeIn";
import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Replace with actual form submission logic (e.g., API call)
    setSubmitted(true);
  };

  return (
    <div className="overflow-hidden">
      {/* ─── HERO ─────────────────────────────────────────────────── */}
      <section className="relative pt-40 pb-16 px-6 border-b border-white/[0.06]">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(201,168,76,0.05) 0%, transparent 70%)",
          }}
        />
        <div className="relative max-w-4xl mx-auto text-center">
          <FadeIn>
            <p
              className="text-xs font-medium uppercase tracking-[0.2em] mb-5"
              style={{ color: "#C9A84C" }}
            >
              Private demo
            </p>
            <h1
              className="font-display text-5xl md:text-6xl lg:text-7xl font-light leading-tight text-white mb-5"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Let&apos;s talk about
              <br />
              <em style={{ color: "#C9A84C" }}>your business.</em>
            </h1>
            <p className="text-white/50 text-lg max-w-xl mx-auto leading-relaxed">
              Leave your details and we will be in touch to arrange a private
              demo tailored to your call flow and operations.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ─── FORM + BOOKING ──────────────────────────────────────── */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16">
          {/* Left: Form */}
          <FadeIn>
            {submitted ? (
              <div className="flex flex-col justify-center h-full py-12">
                <div
                  className="w-6 h-px mb-8"
                  style={{ background: "#C9A84C" }}
                />
                <h2
                  className="font-display text-3xl font-light text-white mb-4"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  Message received.
                </h2>
                <p className="text-white/50 text-base leading-relaxed">
                  We will be in touch within one business day to arrange your
                  private demo.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <p
                  className="text-xs font-medium uppercase tracking-[0.2em] mb-6"
                  style={{ color: "#C9A84C" }}
                >
                  Enquiry form
                </p>

                {[
                  { name: "name", label: "Full name", type: "text", required: true },
                  { name: "company", label: "Company name", type: "text", required: false },
                  { name: "email", label: "Email address", type: "email", required: true },
                  { name: "phone", label: "Phone number", type: "tel", required: false },
                ].map((field) => (
                  <div key={field.name}>
                    <label
                      htmlFor={field.name}
                      className="block text-xs uppercase tracking-widest text-white/40 mb-2"
                    >
                      {field.label}
                      {field.required && (
                        <span style={{ color: "#C9A84C" }}> *</span>
                      )}
                    </label>
                    <input
                      id={field.name}
                      name={field.name}
                      type={field.type}
                      required={field.required}
                      value={form[field.name as keyof typeof form]}
                      onChange={handleChange}
                      className="w-full bg-[#111111] border border-white/[0.08] text-white text-sm px-4 py-3 placeholder-white/20 focus:outline-none focus:border-[#C9A84C]/40 transition-colors duration-200"
                      placeholder=""
                    />
                  </div>
                ))}

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs uppercase tracking-widest text-white/40 mb-2"
                  >
                    Tell us about your business
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    className="w-full bg-[#111111] border border-white/[0.08] text-white text-sm px-4 py-3 placeholder-white/20 focus:outline-none focus:border-[#C9A84C]/40 transition-colors duration-200 resize-none"
                    placeholder="Industry, team size, current call volume — any context helps."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 text-sm font-medium text-[#0A0A0A] bg-[#C9A84C] hover:bg-[#D4B56A] transition-colors duration-200 mt-2"
                >
                  Submit Enquiry
                </button>
              </form>
            )}
          </FadeIn>

          {/* Right: Book directly */}
          <FadeIn delay={0.1}>
            <div className="flex flex-col gap-10">
              {/* Direct booking */}
              <div className="p-8 border border-white/[0.07] bg-[#111111]">
                <p
                  className="text-xs font-medium uppercase tracking-[0.2em] mb-5"
                  style={{ color: "#C9A84C" }}
                >
                  Prefer to book directly
                </p>
                <h3
                  className="font-display text-2xl font-light text-white mb-3"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  Schedule a private demo.
                </h3>
                <p className="text-white/45 text-sm leading-relaxed mb-7">
                  Book a 30-minute call directly. We will walk you through a
                  live demonstration and map out exactly how a system would work
                  for your business.
                </p>
                <a
                  href="https://calendly.com/founder-obsidiangrowth"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full px-6 py-3 text-sm font-medium text-[#0A0A0A] bg-[#C9A84C] hover:bg-[#D4B56A] transition-colors duration-200"
                >
                  Book on Calendly
                </a>
              </div>

              {/* Expectations */}
              <div>
                <p
                  className="text-xs font-medium uppercase tracking-[0.2em] mb-5"
                  style={{ color: "#C9A84C" }}
                >
                  What to expect
                </p>
                <div className="space-y-4">
                  {[
                    "A 30-minute focused call — no sales pressure",
                    "We will ask about your call flow and current setup",
                    "You will see a live AI receptionist in action",
                    "We outline a proposed system specific to your business",
                  ].map((line, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span
                        className="flex-shrink-0 mt-2 w-1 h-1 rounded-full"
                        style={{ background: "#C9A84C" }}
                      />
                      <p className="text-white/55 text-sm leading-relaxed">
                        {line}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Availability note */}
              <div
                className="px-6 py-5 border-l-2"
                style={{ borderColor: "rgba(201,168,76,0.4)", background: "rgba(201,168,76,0.04)" }}
              >
                <p className="text-white/60 text-sm leading-relaxed">
                  We work with a select number of clients at a time. If you are
                  ready to move forward, reach out early.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
