import { Link } from "react-router-dom";

export default function Navbar({ theme, toggleTheme }) {
  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "color-mix(in srgb, var(--bg) 88%, transparent)",
      }}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link
          to="/"
          className="font-mono-tech text-xs font-medium tracking-widest uppercase"
        >
          00 // SANVI NAIK
        </Link>

        <nav className="flex items-center gap-6 text-sm">
          <a href="/#about" className="hidden sm:inline hover:opacity-70">
            About
          </a>
          <a href="/#work" className="hover:opacity-70">
            Work
          </a>
          <a href="/#opensource" className="hidden sm:inline hover:opacity-70">
            Open Source
          </a>
          <a href="/#now" className="hover:opacity-70">
            Now
          </a>
          <a href="/#contact" className="hidden sm:inline hover:opacity-70">
            Contact
          </a>

          <button
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="font-mono-tech cursor-pointer rounded border px-2.5 py-1 text-[11px] tracking-wider uppercase transition-colors"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
            }}
          >
            {theme === "light" ? "PAPER // LIGHT" : "LAB // DARK"}
          </button>
        </nav>
      </div>
    </header>
  );
}