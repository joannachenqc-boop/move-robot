import { useState } from "react";

export function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Labs", href: "#" },
    { label: "Studio", href: "#" },
    { label: "Openings", href: "#" },
    { label: "Shop", href: "#" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[10] px-5 sm:px-8 py-4 sm:py-5">
        <div className="flex flex-row justify-between items-center">
          {/* Logo */}
          <div className="flex flex-row gap-3 items-baseline">
            <span
              className="text-[21px] sm:text-[26px] tracking-tight text-black"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Mainframe®
            </span>
            <span
              className="text-[25px] sm:text-[30px] text-black select-none"
              style={{ letterSpacing: "-0.02em" }}
            >
              ✳︎
            </span>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex flex-row text-[23px] text-black">
            {links.map((link, idx) => (
              <span key={link.label} className="flex items-center">
                <a
                  href={link.href}
                  className="hover:opacity-60 transition-opacity"
                >
                  {link.label}
                </a>
                {idx < links.length - 1 && <span className="mx-[0.4em]">,</span>}
              </span>
            ))}
          </nav>

          {/* Desktop CTA */}
          <a
            href="mailto:hello@mainframe.co"
            className="hidden md:inline text-[23px] text-black underline underline-offset-2 hover:opacity-60 transition-opacity"
          >
            Get in touch
          </a>

          {/* Mobile hamburger */}
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden flex flex-col items-center justify-center"
          >
            <span
              className="block w-6 h-[2px] bg-black transition-transform duration-300"
              style={{
                transform: open
                  ? "rotate(45deg) translate(0, 7px)"
                  : "rotate(0) translate(0, 0)",
                marginBottom: open ? 0 : "5px",
              }}
            />
            <span
              className="block w-6 h-[2px] bg-black transition-opacity duration-300"
              style={{
                opacity: open ? 0 : 1,
                marginBottom: open ? 0 : "5px",
              }}
            />
            <span
              className="block w-6 h-[2px] bg-black transition-transform duration-300"
              style={{
                transform: open
                  ? "rotate(-45deg) translate(0, -7px)"
                  : "rotate(0) translate(0, 0)",
              }}
            />
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        className="fixed inset-0 bg-white/95 backdrop-blur-sm z-[9] flex-col justify-center px-8 gap-8 md:hidden transition-opacity duration-300"
        style={{
          display: open ? "flex" : "none",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
        }}
      >
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-[32px] font-medium text-black hover:opacity-60 transition-opacity"
            onClick={() => setOpen(false)}
          >
            {link.label}
          </a>
        ))}
        <a
          href="mailto:hello@mainframe.co"
          className="text-[32px] font-medium text-black underline underline-offset-2 hover:opacity-60 transition-opacity"
          onClick={() => setOpen(false)}
        >
          Get in touch
        </a>
      </div>
    </>
  );
}
