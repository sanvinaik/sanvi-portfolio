import { Link } from "react-router-dom";

export default function Navbar({ theme, toggleTheme, onOpenPalette }) {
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

        <nav className="flex items-center gap-5 text-sm">
          <a href="/#experience" className="hover:opacity-70">
            Experience
          </a>
          <a href="/#work" className="hover:opacity-70">
            Work
          </a>
          <a href="/#opensource" className="hidden sm:inline hover:opacity-70">
            Open Source
          </a>
          <a href="/#stack" className="hidden md:inline hover:opacity-70">
            Stack
          </a>
          <a href="/#achievements" className="hidden sm:inline hover:opacity-70">
            Achievements
          </a>

          <button
            type="button"
            onClick={onOpenPalette}
            title="Open Command Palette (Ctrl+K or /)"
            className="hidden cursor-pointer rounded border px-2 py-1 font-mono-tech text-[11px] transition-opacity hover:opacity-80 sm:inline-block"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--bg)",
              color: "var(--muted)",
            }}
          >
            ⌘K
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="font-mono-tech cursor-pointer rounded border px-2.5 py-1 text-[11px] tracking-wider uppercase transition-colors"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
            }}
          >
            {theme === "dark" ? "LAB // DARK" : "PAPER // CREAM"}
          </button>
        </nav>
      </div>
    </header>
  );
}