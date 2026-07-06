import { useEffect, useState } from "react";
import { useTypewriter } from "../hooks/useTypewriter";

const PILLS = [
  "Pitch us an idea",
  "Come work here",
  "Send a brief hello",
  "See how we operate",
];

export function Hero() {
  const { displayed, done } = useTypewriter({
    text: "Glad you stopped in. Good taste tends to find us. Now, what are we building?",
    speed: 38,
    startDelay: 600,
  });

  const [pillsVisible, setPillsVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setPillsVisible(true), 400);
    return () => clearTimeout(t);
  }, []);

  const copyEmail = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText("hello@mainframe.co").catch(() => {});
    }
  };

  return (
    <section className="relative h-screen w-full flex flex-col overflow-hidden px-5 sm:px-8 md:px-10 justify-end pb-12 md:justify-center md:pb-0">
      <div className="max-w-xl relative z-10">
        {/* Blurred intro label */}
        <p
          className="pointer-events-none select-none mb-5 sm:mb-6 text-black"
          style={{
            fontSize: "clamp(18px, 4vw, 26px)",
            lineHeight: 1.3,
            fontWeight: 400,
            filter: "blur(4px)",
          }}
        >
          Hey there, meet A.R.I.A,
          <br />
          Mainframe&#39;s Adaptive Response Interface Agent
        </p>

        {/* Typewriter text */}
        <p
          className="mb-5 sm:mb-6 text-black"
          style={{
            fontSize: "clamp(18px, 4vw, 26px)",
            lineHeight: 1.35,
            fontWeight: 400,
            minHeight: "54px",
          }}
        >
          {displayed}
          {!done && <span className="cursor-blink" />}
        </p>

        {/* Pills */}
        <div
          className="flex flex-wrap gap-y-1"
          style={{
            opacity: pillsVisible ? 1 : 0,
            transform: pillsVisible ? "translateY(0)" : "translateY(8px)",
            transition: "opacity 0.4s ease, transform 0.4s ease",
          }}
        >
          {PILLS.map((label) => (
            <a
              key={label}
              href="#"
              className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200"
            >
              {label}
            </a>
          ))}

          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              copyEmail();
            }}
            className="inline-flex items-center justify-center text-white bg-transparent border border-white rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-white hover:text-black transition-colors duration-200 gap-2 sm:gap-3"
          >
            <span className="underline underline-offset-1">Reach us: hello@mainframe.co</span>
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden
            >
              <rect
                x="8"
                y="8"
                width="12"
                height="12"
                rx="2"
                stroke="currentColor"
                strokeWidth="2"
              />
              <rect
                x="4"
                y="4"
                width="12"
                height="12"
                rx="2"
                stroke="currentColor"
                strokeWidth="2"
                fill="transparent"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
