import FadeIn from "../components/FadeIn";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — Obsidian Growth",
  description:
    "Obsidian Growth is a boutique AI automation firm building custom AI Receptionist systems for established businesses.",
};

const values = [
  {
    title: "Quality Over Volume",
    description:
      "We take on a limited number of clients at a time. Each system receives focused attention from start to finish.",
  },
  {
    title: "Long-Term Partnership",
    description:
      "We are not a one-time build agency. We stay with you, optimising the system as your business evolves.",
  },
  {
    title: "No Templates",
    description:
      "Every system is built from your specific requirements. If it does not reflect how you operate, we rebuild it.",
  },
  {
    title: "Results Over Noise",
    description:
      "We measure success by concrete outcomes — calls handled, appointments booked, leads qualified.",
  },
];

export default function AboutPage() {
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
              Who we are
            </p>
            <h1
              className="font-display text-5xl md:text-6xl lg:text-7xl font-light leading-tight text-white mb-6"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Built to solve
              <br />
              <em style={{ color: "#C9A84C" }}>a real problem.</em>
            </h1>
            <p className="text-white/50 text-lg max-w-xl leading-relaxed">
              Missed calls cost businesses more than they realise. We built
              Obsidian Growth to eliminate that problem — permanently, and
              without adding to your team&apos;s workload.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ─── MISSION ─────────────────────────────────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start">
          <FadeIn>
            <p
              className="text-xs font-medium uppercase tracking-[0.2em] mb-5"
              style={{ color: "#C9A84C" }}
            >
              Our focus
            </p>
            <h2
              className="font-display text-4xl md:text-5xl font-light leading-tight text-white"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Eliminate missed calls.
              <br />
              Eliminate
              <br />
              <em style={{ color: "#C9A84C" }}>reception overhead.</em>
            </h2>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="space-y-6 pt-1">
              <p className="text-white/60 text-base leading-relaxed">
                Obsidian Growth was founded to help established businesses
                eliminate the operational friction of front-desk management. Too
                many calls were going unanswered. Too many leads were slipping
                away after hours.
              </p>
              <p className="text-white/60 text-base leading-relaxed">
                We focus on quality over volume. Each client we work with
                receives a system designed specifically for their business — not
                a product adapted from a template.
              </p>
              <p className="text-white/60 text-base leading-relaxed">
                Our team of experienced AI developers, systems designers, and
                automation specialists treat every engagement as a long-term
                partnership. The goal is not deployment. The goal is results.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ─── VALUES ──────────────────────────────────────────────── */}
      <section className="py-24 px-6 border-t border-white/[0.06] bg-[#0D0D0D]">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <p
              className="text-xs font-medium uppercase tracking-[0.2em] mb-4"
              style={{ color: "#C9A84C" }}
            >
              How we operate
            </p>
            <h2
              className="font-display text-4xl md:text-5xl font-light text-white mb-14"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Our principles.
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-6">
            {values.map((item, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <div className="p-8 border border-white/[0.07] bg-[#111111] h-full">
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

      {/* ─── WHAT WE ARE NOT ─────────────────────────────────────── */}
      <section className="py-24 px-6 border-t border-white/[0.06]">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div>
                <p
                  className="text-xs font-medium uppercase tracking-[0.2em] mb-5"
                  style={{ color: "#C9A84C" }}
                >
                  For clarity
                </p>
                <h2
                  className="font-display text-4xl md:text-5xl font-light text-white leading-tight"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  What we
                  <br />
                  are not.
                </h2>
              </div>
              <div className="space-y-5 pt-1">
                {[
                  "Not a SaaS product with monthly tiers",
                  "Not a chatbot builder with drag-and-drop",
                  "Not a freelancer with a template library",
                  "Not set-and-forget. We stay engaged.",
                ].map((line, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span
                      className="flex-shrink-0 mt-2 w-1 h-1 rounded-full"
                      style={{ background: "rgba(201,168,76,0.5)" }}
                    />
                    <p className="text-white/55 text-base leading-relaxed">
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
              Work with a team that
              <br />
              <em style={{ color: "#C9A84C" }}>stays with you.</em>
            </h2>
            <p className="text-white/45 text-base mb-10">
              Start with a private demo. No pressure, no obligations.
            </p>
            <a
              href="https://calendly.com/founder-obsidiangrowth"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-10 py-4 text-sm font-medium text-[#0A0A0A] bg-[#C9A84C] hover:bg-[#D4B56A] transition-colors duration-200"
            >
              Request a Private Demo
            </a>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
