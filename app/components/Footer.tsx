import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#0A0A0A]">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Brand */}
          <div>
            <span
              className="font-display text-xl font-medium tracking-wide text-white"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Obsidian{" "}
              <span style={{ color: "#C9A84C" }}>Growth</span>
            </span>
            <p className="text-white/40 text-sm mt-2 max-w-xs leading-relaxed">
              Custom AI Receptionist Systems for established businesses.
            </p>
          </div>

          {/* Links */}
          <nav className="flex flex-col sm:flex-row gap-4 sm:gap-8">
            {[
              { href: "/", label: "Home" },
              { href: "/services", label: "Services" },
              { href: "/about", label: "About" },
              { href: "/contact", label: "Contact" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-white/40 hover:text-white/80 transition-colors duration-200 tracking-wide"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-10 pt-6 border-t border-white/[0.04] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-white/25 text-xs tracking-wide">
            &copy; {new Date().getFullYear()} Obsidian Growth. All rights
            reserved.
          </p>
          <p className="text-white/25 text-xs">
            Boutique AI automation for established businesses.
          </p>
        </div>
      </div>
    </footer>
  );
}
