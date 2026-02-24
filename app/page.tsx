import FadeIn from "./components/FadeIn";
import Link from "next/link";

const authorityPoints = [
  "Custom-built AI systems, not templates",
  "Designed for established businesses",
  "Fully managed and continuously optimised",
  "Secure, compliant, and reliable",
  "Built by experienced developers",
];

const steps = [
  {
    number: "01",
    title: "Consultation & System Design",
    description:
      "We map your call flow, booking logic, and business rules in detail. No generic setup.",
  },
  {
    number: "02",
    title: "Custom AI Build & Integration",
    description:
      "We build and connect your AI receptionist to your phone lines, calendars, and tools.",
  },
  {
    number: "03",
    title: "Launch, Monitor & Optimise",
    description:
      "We continuously improve performance based on real interactions and your business goals.",
  },
];

const capabilities = [
  "Incoming calls and live chat",
  "Appointment scheduling",
  "Lead qualification",
  "Customer questions and FAQs",
  "After-hours support",
  "Call routing and follow-ups",
];

const testimonials = [
  {
    quote:
      "The system handles our booking flow better than any human receptionist we have had. Calls are answered, appointments confirmed, and nothing slips through.",
    name: "James R.",
    role: "Managing Director, Private Dental Clinic",
  },
  {
    quote:
      "We were sceptical at first. Now it is one of the most valuable systems in the business. No missed calls, no admin overhead.",
    name: "Sarah K.",
    role: "Operations Lead, Property Consultancy",
  },
];

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      {/* ─── HERO ─────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-20">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(201,168,76,0.06) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <FadeIn delay={0.05}>
            <p
              className="text-xs font-medium uppercase tracking-[0.2em] mb-8"
              style={{ color: "#C9A84C" }}
            >
              AI Receptionist Systems
            </p>
          </FadeIn>

          <FadeIn delay={0.15}>
            <h1
              className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light leading-[1.08] tracking-tight text-white mb-8"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Your Business,
              <br />
              <em className="not-italic" style={{ color: "#C9A84C" }}>
                Answered Perfectly
              </em>
              <br />— 24/7.
            </h1>
          </FadeIn>

          <FadeIn delay={0.25}>
            <p className="text-white/55 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-12">
              We design and manage custom AI Receptionists that handle calls,
              bookings, and lead qualification so your team does not have to.
            </p>
          </FadeIn>

          <FadeIn delay={0.35}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://calendly.com/founder-obsidiangrowth"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-3.5 text-sm font-medium text-[#0A0A0A] bg-[#C9A84C] hover:bg-[#D4B56A] transition-colors duration-200 w-full sm:w-auto"
              >
                Request a Private Demo
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-3.5 text-sm font-medium text-white/70 hover:text-white border border-white/10 hover:border-white/20 transition-all duration-200 w-full sm:w-auto"
              >
                Speak With a Specialist
              </Link>
            </div>
          </FadeIn>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-25">
          <div className="w-px h-10 bg-gradient-to-b from-white/0 to-white/80" />
        </div>
      </section>

      {/* ─── AUTHORITY ───────────────────────────────────────────── */}
      <section className="py-24 px-6 border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <p
              className="text-xs font-medium uppercase tracking-[0.2em] mb-5"
              style={{ color: "#C9A84C" }}
            >
              Why clients choose us
            </p>
            <h2
              className="font-display text-4xl md:text-5xl font-light leading-tight text-white"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Built for businesses
              <br />
              that cannot afford
              <br />
              <em style={{ color: "#C9A84C" }}>to miss a call.</em>
            </h2>
          </FadeIn>

          <FadeIn delay={0.1}>
            <ul className="space-y-5">
              {authorityPoints.map((point, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span
                    className="flex-shrink-0 mt-1 w-4 h-4 flex items-center justify-center"
                    style={{ color: "#C9A84C" }}
                  >
                    <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5">
                      <path
                        d="M3 8l3.5 3.5L13 4.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-white/75 text-base leading-relaxed">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>

      {/* ─── HOW IT WORKS ────────────────────────────────────────── */}
      <section className="py-24 px-6 border-t border-white/[0.06] bg-[#0D0D0D]">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <p
                className="text-xs font-medium uppercase tracking-[0.2em] mb-4"
                style={{ color: "#C9A84C" }}
              >
                The process
              </p>
              <h2
                className="font-display text-4xl md:text-5xl font-light text-white"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                From brief to live in weeks.
              </h2>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((step, i) => (
              <FadeIn key={step.number} delay={i * 0.1}>
                <div className="p-8 border border-white/[0.07] bg-[#111111] hover:border-white/[0.14] transition-colors duration-300 h-full">
                  <span
                    className="font-display text-5xl font-light leading-none mb-6 block"
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      color: "rgba(201,168,76,0.3)",
                    }}
                  >
                    {step.number}
                  </span>
                  <h3
                    className="font-display text-xl font-medium text-white mb-3 leading-snug"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CAPABILITIES ────────────────────────────────────────── */}
      <section className="py-24 px-6 border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <FadeIn delay={0.1}>
            <div className="flex flex-col gap-3">
              {capabilities.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 px-6 py-4 border border-white/[0.07] bg-[#111111]"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: "#C9A84C" }}
                  />
                  <span className="text-white/75 text-sm tracking-wide">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn>
            <p
              className="text-xs font-medium uppercase tracking-[0.2em] mb-5"
              style={{ color: "#C9A84C" }}
            >
              What it handles
            </p>
            <h2
              className="font-display text-4xl md:text-5xl font-light leading-tight text-white mb-6"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Every interaction.
              <br />
              <em style={{ color: "#C9A84C" }}>Without exception.</em>
            </h2>
            <p className="text-white/50 text-base leading-relaxed">
              Your AI receptionist is trained on your business. It knows how
              you operate, what to say, and when to escalate. Nothing falls
              through the cracks.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ─── PREMIUM FRAMING ─────────────────────────────────────── */}
      <section className="py-28 px-6 border-t border-white/[0.06] bg-[#0D0D0D]">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <p
              className="text-xs font-medium uppercase tracking-[0.2em] mb-6"
              style={{ color: "#C9A84C" }}
            >
              Our approach
            </p>
            <h2
              className="font-display text-5xl md:text-6xl font-light text-white mb-8 leading-tight"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Not Software.
              <br />
              <em style={{ color: "#C9A84C" }}>A System.</em>
            </h2>
            <p className="text-white/55 text-lg leading-relaxed max-w-2xl mx-auto">
              This is not a chatbot subscription. It is a fully-designed
              reception system tailored to how your business actually operates.
              We handle the build, deployment, and ongoing optimisation so you
              get results without internal overhead.
            </p>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="mt-14 grid sm:grid-cols-3 gap-px bg-white/[0.05] border border-white/[0.05]">
              {[
                { label: "Response time", value: "Under 2s" },
                { label: "Availability", value: "24 / 7 / 365" },
                { label: "Setup time", value: "2 – 4 weeks" },
              ].map((stat) => (
                <div key={stat.label} className="bg-[#0D0D0D] px-8 py-8">
                  <p
                    className="font-display text-3xl font-light text-white mb-1"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-white/35 text-xs uppercase tracking-widest">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ─── SOCIAL PROOF ────────────────────────────────────────── */}
      <section className="py-24 px-6 border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <p
              className="text-xs font-medium uppercase tracking-[0.2em] mb-4 text-center"
              style={{ color: "#C9A84C" }}
            >
              Early client results
            </p>
            <h2
              className="font-display text-4xl md:text-5xl font-light text-white text-center mb-14"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              What clients are saying.
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="p-8 border border-white/[0.07] bg-[#111111] h-full flex flex-col justify-between">
                  <p
                    className="font-display text-xl font-light text-white/85 leading-relaxed mb-8"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-7 h-px flex-shrink-0"
                      style={{ background: "#C9A84C" }}
                    />
                    <div>
                      <p className="text-white text-sm font-medium">{t.name}</p>
                      <p className="text-white/40 text-xs mt-0.5">{t.role}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FINAL CTA ───────────────────────────────────────────── */}
      <section
        className="py-28 px-6 border-t border-white/[0.06]"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(201,168,76,0.05) 0%, transparent 70%)",
        }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <h2
              className="font-display text-5xl md:text-6xl font-light text-white mb-6 leading-tight"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Let&apos;s Build Your
              <br />
              <em style={{ color: "#C9A84C" }}>AI Reception System.</em>
            </h2>
            <p className="text-white/45 text-base mb-10 leading-relaxed">
              Limited onboarding availability. We work with a select number of
              clients at a time.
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
