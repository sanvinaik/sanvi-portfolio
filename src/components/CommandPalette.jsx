import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, ArrowUpRight, Terminal } from "lucide-react";

export default function CommandPalette({ open, setOpen, toggleTheme }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const commands = [
    {
      id: "ai-git",
      group: "CASE STUDIES",
      label: "Open AI-Git Architecture & Case Study",
      hint: "/work/ai-git",
      action: () => navigate("/work/ai-git"),
    },
    {
      id: "brainchain",
      group: "CASE STUDIES",
      label: "Open BrainChain 3-Stage Retrieval Dossier",
      hint: "/work/brainchain",
      action: () => navigate("/work/brainchain"),
    },
    {
      id: "cp-compass",
      group: "CASE STUDIES",
      label: "Open CP-Compass Telemetry Dossier",
      hint: "/work/cp-compass",
      action: () => navigate("/work/cp-compass"),
    },
    {
      id: "fineract",
      group: "OPEN SOURCE",
      label: "Jump to Apache Fineract PR Ledger",
      hint: "#opensource",
      action: () => {
        navigate("/");
        setTimeout(() => document.getElementById("opensource")?.scrollIntoView({ behavior: "smooth" }), 50);
      },
    },
    {
      id: "now",
      group: "NAVIGATION",
      label: "Jump to Now (Current Focus)",
      hint: "#now",
      action: () => {
        navigate("/");
        setTimeout(() => document.getElementById("now")?.scrollIntoView({ behavior: "smooth" }), 50);
      },
    },
    {
      id: "theme",
      group: "BENCH CONTROLS",
      label: "Toggle Theme (LAB // DARK ↔ PAPER // CREAM)",
      hint: "THEME",
      action: () => toggleTheme(),
    },
    {
      id: "email",
      group: "CONTACT",
      label: "Copy Email (sanvi.naik0103@gmail.com)",
      hint: "CLIPBOARD",
      action: () => navigator.clipboard.writeText("sanvi.naik0103@gmail.com"),
    },
    {
      id: "resume",
      group: "DOCUMENTS",
      label: "Open Resume (PDF)",
      hint: "/resume.pdf",
      action: () => window.open("/resume.pdf", "_blank"),
    },
  ];

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "/" && !open && document.activeElement?.tagName !== "INPUT") {
        e.preventDefault();
        setOpen(true);
      } else if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, setOpen]);

  if (!open) return null;

  const filtered = commands.filter(
    (c) =>
      c.label.toLowerCase().includes(query.toLowerCase()) ||
      c.group.toLowerCase().includes(query.toLowerCase())
  );

  const runCommand = (cmd) => {
    cmd.action();
    setOpen(false);
    setQuery("");
  };

  return (
    <div
      onClick={() => setOpen(false)}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 px-4 pt-24 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-xl border shadow-2xl"
        style={{
          borderColor: "var(--border)",
          backgroundColor: "var(--bg)",
        }}
      >
        {/* Search Input */}
        <div
          className="flex items-center gap-3 border-b px-4 py-3"
          style={{ borderColor: "var(--border)" }}
        >
          <Search className="h-4 w-4" style={{ color: "var(--accent)" }} />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search dossiers..."
            className="w-full bg-transparent font-mono-tech text-xs outline-none sm:text-sm"
            style={{ color: "var(--ink)" }}
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="cursor-pointer rounded border px-1.5 py-0.5 font-mono-tech text-[10px]"
            style={{ borderColor: "var(--border)", color: "var(--muted)" }}
          >
            ESC
          </button>
        </div>

        {/* Results */}
        <div className="max-h-72 divide-y overflow-y-auto" style={{ borderColor: "var(--border)" }}>
          {filtered.length === 0 ? (
            <div
              className="px-4 py-6 text-center font-mono-tech text-xs"
              style={{ color: "var(--muted)" }}
            >
              NO MATCHING COMMANDS
            </div>
          ) : (
            filtered.map((cmd) => (
              <button
                key={cmd.id}
                type="button"
                onClick={() => runCommand(cmd)}
                className="flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left transition-colors hover:opacity-80"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border)",
                }}
              >
                <div>
                  <span
                    className="block font-mono-tech text-[10px] tracking-wider uppercase"
                    style={{ color: "var(--accent)" }}
                  >
                    {cmd.group}
                  </span>
                  <span className="text-xs font-medium sm:text-sm">
                    {cmd.label}
                  </span>
                </div>
                <span
                  className="inline-flex items-center gap-1 font-mono-tech text-[11px]"
                  style={{ color: "var(--muted)" }}
                >
                  {cmd.hint} <ArrowUpRight className="h-3 w-3" />
                </span>
              </button>
            ))
          )}
        </div>

        <div
          className="flex items-center justify-between border-t px-4 py-2 font-mono-tech text-[10px]"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "var(--bg)",
            color: "var(--muted)",
          }}
        >
          <span className="inline-flex items-center gap-1.5">
            <Terminal className="h-3 w-3" /> SANVI BENCH PALETTE
          </span>
          <span>CTRL+K OR / TO TOGGLE</span>
        </div>
      </div>
    </div>
  );
}