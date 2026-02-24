import FadeIn from "../components/FadeIn";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services — Obsidian Growth",
  description:
    "Custom AI Receptionist systems designed around your business. Calendar integration, voice and chat, ongoing optimisation.",
};

const deliverables = [
  {
    title: "Custom Conversational Logic",
    description:
      "Every response is designed around your business. Tone, terminology, escalation rules — all built to your specification.",
  },
  {
    title: "Business-Specific Training",
    description:
      "Your AI learns your services, pricing structure, team, and how you handle edge cases. No generic responses.",
  },
  {
    title: "Calendar & CRM Integration",
    description:
      "Direct integration with your booking system and CRM. Appointments are confirmed without any manual step.",
  },
  {
    title: "Voice & Chat Channels",
    description:
      "Deploy across inbound calls, website chat, or both. Consistent experience across every channel.",
  },
  {
    title: "Ongoing Support & Optimisation",
    description:
      "We review real interactions, identify gaps, and improve the system continuously. It gets better over time.",
  },
  {
    title: "Reporting & Transparency",
    description:
      "You receive regular reports on call volume, resolution rate, and performance. Full visibility, no black box.",
  },
];

const useCases = [
  {
    industry: "Healthcare & Clinics",
    description:
      "Appointment booking, patient triage, after-hours cover, and prescription enquiries handled with precision.",
  },
  {
    industry: "Property & Real Estate",
    description:
      "Viewing scheduling, lead qualification, landlord and tenant enquiries managed without staff overhead.",
  },
  {
    industry: "Legal & Professional Services",
    description:
      "Initial consultation booking, client intake, and routine enquiries handled professionally and discreetly.",
  },
  {
    industry: "Trades & Home Services",
    description:
      "Quote requests, job scheduling, and follow-ups managed around the clock so you never miss a lead.",
  },
];

export default function ServicesPage() {
  return (
    <div className="overflow-hidden">
      {/* ─── HERO ─────────────────────────────────────────────────── */}
      <section className="relative pt-40 pb-24 px-6 border-b border-white/[0.06]">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(201,168,76,0.05) 0%, transparent 70%)",
          }}
        />
        <div className="relative max-w-4xl mx-auto">
          <FadeIn>
            <p
              className="text-xs font-medium uppercase tracking-[0.2em] mb-5"
              style={{ color: "#C9A84C" }}
            >
              What we build
            </p>
            <h1
              className="font-display text-5xl md:text-6xl lg:text-7xl font-light leading-tight text-white mb-6"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              AI Receptionist
              <br />
              <em style={{ color: "#C9A84C" }}>Systems.</em>
            </h1>
            <p className="text-white/50 text-lg max-w-xl leading-relaxed">
              A done-for-you service. We design, build, and manage your AI
              reception system from the ground up — tailored entirely to your
              business.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ─── DELIVERABLES ────────────────────────────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <p
              className="text-xs font-medium uppercase tracking-[0.2em] mb-4"
              style={{ color: "#C9A84C" }}
            >
              What is included
            </p>
            <h2
              className="font-display text-4xl md:text-5xl font-light text-white mb-14"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Everything. Managed.
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {deliverables.map((item, i) => (
              <FadeIn key={i} delay={i * 0.07}>
                <div className="p-7 border border-white/[0.07] bg-[#111111] hover:border-white/[0.13] transition-colors duration-300 h-full">
                  <div
                    className="w-6 h-px mb-6"
                    style={{ background: "#C9A84C" }}
                  />
                  <h3
                    className="font-display text-xl font-medium text-white mb-3"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── USE CASES ───────────────────────────────────────────── */}
      <section className="py-24 px-6 border-t border-white/[0.06] bg-[#0D0D0D]">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <p
              className="text-xs font-medium uppercase tracking-[0.2em] mb-4"
              style={{ color: "#C9A84C" }}
            >
              Industries served
            </p>
            <h2
              className="font-display text-4xl md:text-5xl font-light text-white mb-14"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Built for your sector.
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-6">
            {useCases.map((item, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <div className="p-8 border border-white/[0.07] bg-[#111111] flex gap-6">
                  <span
                    className="text-xs font-medium uppercase tracking-widest mt-1 flex-shrink-0"
                    style={{ color: "#C9A84C" }}
                  >
                    0{i + 1}
                  </span>
                  <div>
                    <h3
                      className="font-display text-xl font-medium text-white mb-2"
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      {item.industry}
                    </h3>
                    <p className="text-white/50 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── POSITIONING ─────────────────────────────────────────── */}
      <section className="py-24 px-6 border-t border-white/[0.06]">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div>
                <p
                  className="text-xs font-medium uppercase tracking-[0.2em] mb-5"
                  style={{ color: "#C9A84C" }}
                >
                  How we work
                </p>
                <h2
                  className="font-display text-4xl md:text-5xl font-light text-white leading-tight"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  A service.
                  <br />
                  Not a product.
                </h2>
              </div>
              <div className="space-y-5 pt-1">
                {[
                  "We do not sell software licences.",
                  "We do not hand you a tool and leave.",
                  "We build the system, manage it, and improve it.",
                  "You get results. We handle the complexity.",
                ].map((line, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span
                      className="flex-shrink-0 mt-1.5 w-1 h-1 rounded-full"
                      style={{ background: "#C9A84C" }}
                    />
                    <p className="text-white/60 text-base leading-relaxed">
                      {line}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ─── CTA ─────────────────────────────────────────────────── */}
      <section className="py-24 px-6 border-t border-white/[0.06] bg-[#0D0D0D]">
        <div className="max-w-2xl mx-auto text-center">
          <FadeIn>
            <h2
              className="font-display text-4xl md:text-5xl font-light text-white mb-5 leading-tight"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Ready to see it in action?
            </h2>
            <p className="text-white/45 text-base mb-10">
              Book a consultation and we will walk you through exactly how it
              would work for your business.
            </p>
            <a
              href="https://calendly.com/founder-obsidiangrowth"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-10 py-4 text-sm font-medium text-[#0A0A0A] bg-[#C9A84C] hover:bg-[#D4B56A] transition-colors duration-200"
            >
              Book a Consultation
            </a>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
